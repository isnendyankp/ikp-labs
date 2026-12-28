/**
 * API Service untuk Frontend-Backend Communication
 *
 * Service ini handle:
 * - HTTP requests ke backend (localhost:8081)
 * - CORS headers
 * - JWT token management
 * - Error handling
 * - Type safety
 */

import {
  UserRegistrationRequest,
  UserRegistrationResponse,
  LoginRequest,
  LoginResponse,
  ApiResponse,
  ApiError,
} from '../types/api';
import {
  getToken,
  saveToken,
  removeToken,
  createAuthHeaders,
} from '../lib/apiClient';

// === CONFIGURATION ===

// Use environment variable for production, fallback to localhost for development
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';

// === CONSTANTS ===

const DEFAULT_HEADERS: HeadersInit = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

/**
 * Generic API request handler with error handling
 *
 * Content-Type is only forced to `application/json` when the request body is
 * not `FormData` — a `FormData` body needs the browser to set its own
 * `multipart/form-data; boundary=...` header. Response parsing only attempts
 * `JSON.parse()` when the response actually has a body and that body is
 * non-empty; empty bodies (e.g. 201/204 responses) resolve with `data: undefined`.
 */
export async function apiRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const isFormData = options.body instanceof FormData;

    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      credentials: 'include', // Important for CORS with cookies/auth
      headers: {
        ...(isFormData ? { Accept: 'application/json' } : DEFAULT_HEADERS),
        ...options.headers,
      },
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const responseText = await response.text();

    let data: T | ApiError | undefined;

    if (responseText) {
      if (!isJson) {
        // If response has a body but it's not JSON, treat as error
        throw new Error('Invalid response format');
      }
      data = JSON.parse(responseText);
    }

    if (response.ok) {
      return {
        data: data as T,
        status: response.status,
      };
    } else {
      return {
        error: (data as ApiError | undefined) ?? {
          message: response.statusText || 'Request failed',
          errorCode: 'UNKNOWN_ERROR',
        },
        status: response.status,
      };
    }
  } catch (error) {
    console.error('API Request failed:', error);
    return {
      error: {
        message:
          error instanceof Error ? error.message : 'Network error occurred',
        errorCode: 'NETWORK_ERROR',
      },
      status: 0,
    };
  }
}

// === API FUNCTIONS ===

/**
 * Register new user
 * POST /api/auth/register
 *
 * Returns LoginResponse with JWT token so user can login immediately
 */
export async function registerUser(
  userData: UserRegistrationRequest
): Promise<ApiResponse<LoginResponse>> {
  console.log('🚀 Registering user:', {
    email: userData.email,
    fullName: userData.fullName,
  });

  const response = await apiRequest<LoginResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });

  if (response.data?.success && response.data.token) {
    console.log('✅ Registration successful, saving token');
    saveToken(response.data.token);
  } else if (response.error) {
    console.error('❌ Registration failed:', response.error);
  }

  return response;
}

/**
 * Login user
 * POST /api/auth/login
 */
export async function loginUser(
  credentials: LoginRequest
): Promise<ApiResponse<LoginResponse>> {
  console.log('🚀 Logging in user:', { email: credentials.email });

  const response = await apiRequest<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  if (response.data?.success && response.data.token) {
    console.log('✅ Login successful, saving token');
    saveToken(response.data.token);
  } else if (response.error) {
    console.error('❌ Login failed:', response.error);
  }

  return response;
}

/**
 * Logout user (client-side)
 */
export function logoutUser(): void {
  console.log('🚀 Logging out user');
  removeToken();
  console.log('✅ Token removed');
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  const token = getToken();
  return !!token;
}

/**
 * Get current auth token
 */
export function getAuthToken(): string | null {
  return getToken();
}

// === PROTECTED API FUNCTIONS ===
// Functions yang memerlukan JWT token

/**
 * Get user profile (protected)
 * GET /api/users/{id}
 */
export async function getUserProfile(
  userId: number
): Promise<ApiResponse<UserRegistrationResponse>> {
  console.log('🚀 Getting user profile:', userId);

  const token = getToken();
  if (!token) {
    return {
      error: {
        message: 'No authentication token found',
        errorCode: 'UNAUTHORIZED',
      },
      status: 401,
    };
  }

  const response = await apiRequest<UserRegistrationResponse>(
    `/api/users/${userId}`,
    {
      method: 'GET',
      headers: createAuthHeaders(),
    }
  );

  if (response.data) {
    console.log('✅ Profile retrieved:', response.data);
  } else if (response.error) {
    console.error('❌ Profile retrieval failed:', response.error);

    // If token is invalid, remove it
    if (response.status === 401 || response.status === 403) {
      removeToken();
    }
  }

  return response;
}

// === EXPORT DEFAULT ===

const apiService = {
  registerUser,
  loginUser,
  logoutUser,
  isAuthenticated,
  getAuthToken,
  getUserProfile,
};

export default apiService;
