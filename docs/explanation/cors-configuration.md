# CORS Configuration

This document explains why KameraVue's backend needs CORS configuration and how the current configuration works.

## What Is CORS?

Browsers enforce the Same-Origin Policy: a page served from one origin (scheme + host + port) cannot call an API on a different origin unless that API explicitly allows it. CORS (Cross-Origin Resource Sharing) is the mechanism a server uses to grant that permission.

## Why CORS Matters Here

KameraVue's frontend and backend are genuinely different origins in both environments this app runs in - this isn't a local-development-only workaround:

- **Development**: frontend at `http://localhost:3002`, backend at `http://localhost:8081` - different ports.
- **Production**: frontend on Vercel (`https://kameravue.vercel.app`), backend on a separate DigitalOcean Droplet - different hosts entirely.

Without CORS configuration, the browser would block every API call the frontend makes to the backend, in both environments.

## The Preflight Mechanic

For anything beyond a "simple" request - a JSON body, an `Authorization` header, and so on - the browser doesn't send the real request immediately. It first sends an `OPTIONS` request ("preflight") asking the server's permission, and only sends the real request if the server's CORS response allows it.

```text
Browser (frontend origin)          Backend (API origin)
        │                                  │
        │  1. OPTIONS /api/... (preflight) │
        │ ────────────────────────────────▶│
        │                                  │
        │  2. CORS headers: allowed?       │
        │ ◀────────────────────────────────│
        │                                  │
        │  3. If allowed: real request     │
        │    (e.g. POST with JWT)          │
        │ ────────────────────────────────▶│
        │                                  │
        │  4. Actual response              │
        │ ◀────────────────────────────────│
```

The browser caches a successful preflight response for 1 hour (`setMaxAge(3600L)` in the config), so it doesn't repeat this round-trip for every request within that window.

## Key Components

The configuration lives in `CorsConfig.java`, applied to every endpoint (`registerCorsConfiguration("/**", ...)`). Spring Security auto-detects this bean - no separate wiring is needed elsewhere.

### `allowedOrigins`

An explicit allowlist, not a wildcard: 6 development localhost origins (ports 3000-3005, covering Next.js's auto-port-reassignment when a port is already taken) plus 3 production origins - `https://kameravue.com` and `https://www.kameravue.com`, and the live `https://kameravue.vercel.app`.

### `allowedMethods`

`GET`, `POST`, `PUT`, `DELETE`, `OPTIONS` - the HTTP verbs the frontend actually uses, plus `OPTIONS` for preflight itself.

### `allowedHeaders`

`Authorization` is the one that matters most for this app's auth model - it carries the JWT bearer token on every authenticated request. Also allowed: `Content-Type`, `Accept`, `Origin`, the two `Access-Control-Request-*` preflight headers, and `X-Requested-With`.

### `exposedHeaders`

Browsers hide all but a small default set of response headers from JavaScript unless the server explicitly exposes them. This config exposes `Access-Control-Allow-Origin`, `Access-Control-Allow-Credentials`, and `Authorization` so frontend code can read them.

### `allowCredentials(true)`

Required so the browser will attach, and the server will accept, the `Authorization` header cross-origin.

## Security Considerations

The CORS specification forbids combining `allowCredentials(true)` with a wildcard `"*"` origin. This is why the configuration must enumerate explicit origins rather than using `"*"` - it isn't a stylistic choice, it's the only valid configuration once credentials are allowed. A wildcard origin with credentials enabled would let any website read authenticated responses on a user's behalf, which is exactly what CORS exists to prevent.

## Trade-offs and Design Decisions

### Keeping dead domains in the allowlist

`https://kameravue.com` and `https://www.kameravue.com` no longer resolve - DNS for that domain is dead (see [`plans/done/2026-12-16__fix-broken-links-domain-and-paths/`](../../plans/done/2026-12-16__fix-broken-links-domain-and-paths/README.md) for the full backstory). The code comment explicitly keeps them "for when restored."

- **Pro**: no code change needed if the custom domain is ever reinstated.
- **Con**: a reader inspecting this list today might wrongly assume both domains are live. They aren't - the only live production origin is `https://kameravue.vercel.app`.

## Related Concepts

- [Protected Routes Architecture](./protected-routes-architecture.md) - How authenticated requests reach the backend in the first place
- [Authentication Architecture](./authentication-architecture.md) - JWT flow and login process
