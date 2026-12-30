/**
 * Gallery Service - API Communication untuk Gallery Feature
 *
 * Service ini handle:
 * - Upload photo (POST /api/gallery)
 * - Get user photos (GET /api/gallery/user/{userId})
 * - Get public photos (GET /api/gallery/public)
 * - Get photo by ID (GET /api/gallery/{id})
 * - Update photo (PUT /api/gallery/{id})
 * - Delete photo (DELETE /api/gallery/{id})
 * - JWT authentication untuk protected endpoints
 */

import {
  GalleryPhotoResponse,
  GalleryPhotoDetailResponse,
  GalleryListResponse,
  GalleryUpdateRequest,
  ApiResponse,
} from '../types/api';
import { createAuthHeaders, createFormDataHeaders } from '../lib/apiClient';
import { apiRequest } from './api';

// === CONFIGURATION ===

// Use environment variable for production, fallback to localhost for development
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';

// === API FUNCTIONS ===

/**
 * Upload photo to gallery
 * POST /api/gallery/upload
 *
 * @param file - Image file to upload
 * @param title - Optional title
 * @param description - Optional description
 * @param isPublic - Privacy setting
 */
export async function uploadPhoto(
  file: File,
  title?: string,
  description?: string,
  isPublic: boolean = false
): Promise<ApiResponse<GalleryPhotoResponse>> {
  console.log('🚀 Uploading photo:', { fileName: file.name, title, isPublic });

  const formData = new FormData();
  formData.append('file', file);
  if (title) formData.append('title', title);
  if (description) formData.append('description', description);
  formData.append('isPublic', String(isPublic));

  const response = await apiRequest<GalleryPhotoResponse>(
    '/api/gallery/upload',
    {
      method: 'POST',
      headers: createFormDataHeaders(),
      body: formData,
    }
  );

  if (response.error) {
    console.error('❌ Upload failed:', response.error);
  } else {
    console.log('✅ Photo uploaded successfully:', response.data);
  }

  return response;
}

/**
 * Get user's photos with pagination and sorting
 * GET /api/gallery/my-photos?page=0&size=12&sortBy=newest
 *
 * Returns GalleryListResponse with photos array and pagination metadata
 *
 * @param userId - User ID (not used, kept for compatibility)
 * @param page - Page number (0-indexed)
 * @param size - Items per page (default: 12)
 * @param sortBy - Sort option (default: newest)
 */
export async function getUserPhotos(
  userId: number,
  page: number = 0,
  size: number = 12,
  sortBy: string = 'newest'
): Promise<ApiResponse<GalleryListResponse>> {
  console.log('🚀 Fetching user photos:', { userId, page, size, sortBy });

  const response = await apiRequest<GalleryListResponse>(
    `/api/gallery/my-photos?page=${page}&size=${size}&sortBy=${sortBy}`,
    {
      method: 'GET',
      headers: createFormDataHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Fetch failed:', response.error);
  } else {
    // Backend returns GalleryListResponse object with photos array AND pagination metadata
    console.log(
      '✅ Photos fetched:',
      response.data?.photos?.length || 0,
      'Page:',
      response.data?.currentPage,
      'Total pages:',
      response.data?.totalPages
    );
  }

  return response;
}

/**
 * Get public photos with pagination and sorting
 * GET /api/gallery/public?page=0&size=12&sortBy=newest
 *
 * Returns GalleryListResponse with photos array and pagination metadata
 *
 * @param page - Page number (0-indexed)
 * @param size - Items per page (default: 12)
 * @param sortBy - Sort option (default: newest)
 */
export async function getPublicPhotos(
  page: number = 0,
  size: number = 12,
  sortBy: string = 'newest'
): Promise<ApiResponse<GalleryListResponse>> {
  console.log('🚀 Fetching public photos:', { page, size, sortBy });

  const response = await apiRequest<GalleryListResponse>(
    `/api/gallery/public?page=${page}&size=${size}&sortBy=${sortBy}`,
    {
      method: 'GET',
      headers: createFormDataHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Fetch failed:', response.error);
  } else {
    // Backend returns GalleryListResponse object with photos array AND pagination metadata
    console.log(
      '✅ Public photos fetched:',
      response.data?.photos?.length || 0,
      'Page:',
      response.data?.currentPage,
      'Total pages:',
      response.data?.totalPages
    );
  }

  return response;
}

/**
 * Get photo by ID
 * GET /api/gallery/photo/{id}
 *
 * @param photoId - Photo ID
 */
export async function getPhotoById(
  photoId: number
): Promise<ApiResponse<GalleryPhotoDetailResponse>> {
  console.log('🚀 Fetching photo:', photoId);

  const response = await apiRequest<GalleryPhotoDetailResponse>(
    `/api/gallery/photo/${photoId}`,
    {
      method: 'GET',
      headers: createFormDataHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Fetch failed:', response.error);
  } else {
    console.log('✅ Photo fetched:', response.data);
  }

  return response;
}

/**
 * Update photo metadata
 * PUT /api/gallery/photo/{id}
 *
 * @param photoId - Photo ID
 * @param updates - Fields to update
 */
export async function updatePhoto(
  photoId: number,
  updates: GalleryUpdateRequest
): Promise<ApiResponse<GalleryPhotoResponse>> {
  console.log('🚀 Updating photo:', { photoId, updates });

  const response = await apiRequest<GalleryPhotoResponse>(
    `/api/gallery/photo/${photoId}`,
    {
      method: 'PUT',
      headers: createAuthHeaders(),
      body: JSON.stringify(updates),
    }
  );

  if (response.error) {
    console.error('❌ Update failed:', response.error);
  } else {
    console.log('✅ Photo updated:', response.data);
  }

  return response;
}

/**
 * Delete photo
 * DELETE /api/gallery/photo/{id}
 *
 * Backend returns 204 No Content (empty response body)
 *
 * @param photoId - Photo ID
 */
export async function deletePhoto(
  photoId: number
): Promise<ApiResponse<GalleryPhotoResponse>> {
  console.log('🚀 Deleting photo:', photoId);

  const response = await apiRequest<GalleryPhotoResponse>(
    `/api/gallery/photo/${photoId}`,
    {
      method: 'DELETE',
      headers: createFormDataHeaders(),
    }
  );

  if (response.error) {
    console.error('❌ Delete failed:', response.error);
    return response;
  }

  // Backend returns 204 No Content - apiRequest resolves data as undefined,
  // but callers check truthiness of `data` to detect success, so substitute
  // a truthy placeholder here (same contract as before this migration).
  console.log('✅ Photo deleted successfully');
  return { data: {} as GalleryPhotoResponse, status: response.status };
}

/**
 * Get photo URL for display
 * Backend stores: "gallery/user-X/photo-Y.jpg"
 * Spring serves from: "/uploads/**"
 * So we need: http://localhost:8081/uploads/gallery/user-X/photo-Y.jpg
 *
 * @param filePath - Path from GalleryPhoto.filePath (e.g., "gallery/user-132/photo-1.jpg")
 */
export function getPhotoUrl(filePath: string): string {
  // Add "uploads/" prefix if not already present
  const path = filePath.startsWith('uploads/')
    ? filePath
    : `uploads/${filePath}`;
  return `${API_BASE_URL}/${path}`;
}

// === EXPORT DEFAULT ===

const galleryService = {
  uploadPhoto,
  getUserPhotos,
  getPublicPhotos,
  getPhotoById,
  updatePhoto,
  deletePhoto,
  getPhotoUrl,
};

export default galleryService;
