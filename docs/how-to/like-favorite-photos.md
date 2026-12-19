# How to Like and Favorite Photos

Learn how to like and favorite photos in the gallery - two related but independent ways to interact with a photo.

## What You'll Learn

- The difference between liking and favoriting a photo
- How to like a photo and view your Liked Photos page
- How to favorite a photo and view your Favorited Photos page
- What happens when a like or favorite action is blocked

## Prerequisites

- You must be logged in to your account

## Likes vs. Favorites

Likes and favorites look similar but serve different purposes, and a photo's like-state and favorite-state are completely independent of each other - a photo can be liked and not favorited, favorited and not liked, both, or neither.

|                                 | Likes                                                                 | Favorites                                  |
| ------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ |
| Icon                            | Heart (outline → filled, red)                                         | Star (outline → filled, gold)              |
| Count shown                     | Yes - a public count next to the button                               | No - favorites are a private bookmark list |
| Can you act on your own photo?  | No - the button is disabled, labeled "You cannot like your own photo" | Yes                                        |
| Can you act on a private photo? | No - only public photos can be liked                                  | Only if it's your own private photo        |
| Where your collection lives     | `/myprofile/liked-photos`                                             | `/myprofile/favorited-photos`              |
| Use case                        | Public appreciation                                                   | Personal "save for later"                  |

## Liking a Photo

### 1. Click the Heart Icon

Click the outline heart (♡) on any public photo. It immediately fills in (❤️) and the like count increases by one - the update happens instantly in the UI, before the server confirms it.

### 2. If the Action Is Blocked

Liking is rejected in a few cases:

- **It's your own photo** - the heart button is disabled client-side with the label "You cannot like your own photo."
- **The photo is private** - only public photos can be liked.
- **You already liked it** - liking the same photo twice is rejected.
- **You're not logged in** - the request is rejected and the like is not saved.

If the request fails for any reason after you've clicked, the heart and count roll back to their previous state and an error message appears so you can retry.

### 3. View Your Liked Photos

Go to `/myprofile/liked-photos` to see every photo you've liked, newest first, 12 photos per page. If you haven't liked anything yet, you'll see "You haven't liked any photos yet" with a suggestion to explore the gallery. Unliking a photo removes it from this page immediately, and your liked photos persist across page refreshes.

## Favoriting a Photo

### 1. Click the Star Icon

Click the outline star (☆) on any photo. It immediately fills in (⭐) - there's no count shown anywhere, since favorites are a private list only you can see.

### 2. If the Action Is Blocked

Favoriting is rejected in fewer cases than liking:

- **The photo is private and isn't yours** - you can favorite your own private photos, but not someone else's.
- **You already favorited it** - favoriting the same photo twice is rejected.
- **You're not logged in** - the request is rejected and the favorite is not saved.

Notably, you CAN favorite your own photos - this is the key difference from likes.

Just like likes, a failed request rolls the star back to its previous state with an error message and a chance to retry.

### 3. View Your Favorited Photos

Go to `/myprofile/favorited-photos` to see every photo you've favorited. Only you can see this list - no other user can view your favorites, even if they know your account. (`/gallery/favorited` also works - it's an alias that redirects to the same page.)

## Testing Coverage

Likes are fully covered by `specs/gallery/photo-likes.feature`. Favorites currently have no dedicated Gherkin spec - this is a known documentation/test gap, not a missing feature. The behavior described above is accurate to the shipped code, but it isn't yet backed by an automated spec the way likes are.

## Related Guides

- [Sort Gallery Photos](./sort-gallery-photos.md) - Sort by most liked or most favorited
- [Upload Photos](./upload-photos.md) - Add new photos to like and favorite
