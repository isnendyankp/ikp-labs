/**
 * Photo Like Service - API Communication untuk Photo Like Feature
 *
 * Service ini handle:
 * - Like photo (POST /api/gallery/photo/{id}/like)
 * - Unlike photo (DELETE /api/gallery/photo/{id}/like)
 * - Get liked photos (GET /api/gallery/liked-photos)
 * - JWT authentication untuk semua endpoints
 *
 * ANALOGI SEDERHANA:
 * ==================
 * Bayangkan Instagram Like Service:
 * - User klik ♡ (empty heart) → API call likePhoto() → Server save like → ❤️ (filled heart)
 * - User klik ❤️ lagi → API call unlikePhoto() → Server delete like → ♡ (empty heart)
 * - User buka "Liked Photos" → API call getLikedPhotos() → Server return semua foto yang di-like
 */

import { GalleryListResponse, ApiResponse } from '../types/api';
import { createAuthHeaders } from '../lib/apiClient';
import { apiRequest } from './api';

// === API FUNCTIONS ===

/**
 * Like a photo
 * POST /api/gallery/photo/{photoId}/like
 *
 * Validation (handled by backend):
 * - Photo must exist
 * - Photo must be public (can't like private photos)
 * - User cannot like their own photo
 * - User cannot like same photo twice
 *
 * HTTP Status Codes:
 * - 201 Created: Like saved successfully
 * - 400 Bad Request: Validation failed (private photo, own photo)
 * - 404 Not Found: Photo doesn't exist
 * - 409 Conflict: Already liked
 * - 401 Unauthorized: No JWT token
 *
 * @param photoId - ID of photo to like
 * @returns ApiResponse with empty data (backend returns 201 with no body)
 */
export async function likePhoto(photoId: number): Promise<ApiResponse<void>> {
  console.log('❤️ Liking photo:', photoId);

  const response = await apiRequest<void>(
    `/api/gallery/photo/${photoId}/like`,
    {
      method: 'POST',
      headers: createAuthHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Like failed:', response.error);
  } else {
    console.log('✅ Photo liked successfully:', photoId);
  }

  return response;
}

/**
 * Unlike a photo
 * DELETE /api/gallery/photo/{photoId}/like
 *
 * Validation (handled by backend):
 * - Photo must exist
 * - User must have liked this photo before
 *
 * HTTP Status Codes:
 * - 204 No Content: Unlike successful
 * - 400 Bad Request: Photo not liked by user
 * - 404 Not Found: Photo doesn't exist
 * - 401 Unauthorized: No JWT token
 *
 * @param photoId - ID of photo to unlike
 * @returns ApiResponse with empty data (backend returns 204 No Content)
 */
export async function unlikePhoto(photoId: number): Promise<ApiResponse<void>> {
  console.log('💔 Unliking photo:', photoId);

  const response = await apiRequest<void>(
    `/api/gallery/photo/${photoId}/like`,
    {
      method: 'DELETE',
      headers: createAuthHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Unlike failed:', response.error);
  } else {
    console.log('✅ Photo unliked successfully:', photoId);
  }

  return response;
}

/**
 * Get liked photos for current user with sorting
 * GET /api/gallery/liked-photos?page=0&size=12&sortBy=newest
 *
 * Returns paginated list of photos liked by current user.
 * Photos can be sorted by: newest, oldest, mostLiked, mostFavorited.
 *
 * HTTP Status Codes:
 * - 200 OK: Success, returns GalleryListResponse
 * - 401 Unauthorized: No JWT token
 *
 * Response Structure:
 * {
 *   "photos": [...],
 *   "currentPage": 0,
 *   "totalPages": 3,
 *   "totalPhotos": 25,
 *   "pageSize": 12,
 *   "hasNext": true,
 *   "hasPrevious": false
 * }
 *
 * @param page - Page number (0-indexed, default: 0)
 * @param size - Items per page (default: 12)
 * @param sortBy - Sort option (default: newest)
 * @returns ApiResponse with GalleryListResponse
 */
export async function getLikedPhotos(
  page: number = 0,
  size: number = 12,
  sortBy: string = 'newest'
): Promise<ApiResponse<GalleryListResponse>> {
  console.log('🚀 Fetching liked photos:', { page, size, sortBy });

  const response = await apiRequest<GalleryListResponse>(
    `/api/gallery/liked-photos?page=${page}&size=${size}&sortBy=${sortBy}`,
    {
      method: 'GET',
      headers: createAuthHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Fetch liked photos failed:', response.error);
  } else {
    console.log(
      '✅ Liked photos fetched:',
      response.data?.photos?.length || 0,
      'Page:',
      response.data?.currentPage,
      'Total:',
      response.data?.totalItems
    );
  }

  return response;
}

// === EXPORT DEFAULT ===

const photoLikeService = {
  likePhoto,
  unlikePhoto,
  getLikedPhotos,
};

export default photoLikeService;
