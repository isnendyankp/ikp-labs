# How to Upload Photos

Learn how to add new photos to your gallery, from opening the upload page to choosing who can see your photo.

## What You'll Learn

- The two ways to open the upload page
- Accepted file types and the 5MB size limit
- How title, description, and the public/private toggle work
- What happens when an upload succeeds or fails

## Prerequisites

- You must be logged in to your account

## Step-by-Step Guide

### 1. Open the Upload Page

There are two ways to get to the Upload Photo page (`/gallery/upload`):

- **Floating upload button** - A green circular button fixed to the bottom-right corner of every gallery page. Click it to jump straight to the upload page.
- **Direct navigation** - Go to `/gallery/upload` directly. If you aren't logged in, you'll be redirected to `/login` first.

### 2. Select or Drop a Photo

Click the dashed-border upload zone to browse your files, or drag and drop an image directly onto it. Once a file is selected, a preview of the photo replaces the upload prompt, and the filename and size are shown below the zone.

### 3. Add an Optional Title and Description

- **Title** - up to 100 characters, with a live `{count}/100` counter.
- **Description** - up to 500 characters, with a live `{count}/500` counter.

Both fields are optional - you can upload a photo with neither filled in.

### 4. Choose Public or Private

Check the **"Make this photo public (visible to everyone)"** checkbox if you want the photo visible to other users. Leave it unchecked to keep the photo private - this is the default state every time you open the form.

### 5. Upload

Click **Upload Photo**. The button is disabled until a file is selected, and shows "Uploading..." while the request is in flight.

- **On success**: a "Photo uploaded successfully!" toast appears, and you're redirected to `/gallery`.
- **On failure**: a red error banner appears above the buttons, showing the server's error message. The form stays filled in so you can retry.

Use **Clear** to reset the whole form (file, preview, title, description, and privacy toggle) without leaving the page, or **Cancel** to go back to `/gallery` without uploading.

## File Requirements

| Rule           | Value                     | What happens if violated                                                         |
| -------------- | ------------------------- | -------------------------------------------------------------------------------- |
| Accepted types | JPEG, JPG, PNG, GIF, WebP | "Only image files (JPEG, PNG, GIF, WebP) are allowed. Maximum file size is 5MB." |
| Maximum size   | 5MB                       | "File size must be less than 5MB"                                                |

These checks run client-side as soon as you select a file, before you can even start the upload - but they're a convenience, not the only safeguard. The backend independently re-validates file type and size on every upload request, so a request that somehow bypasses the browser check is still rejected server-side.

Your uploaded photos are stored in a directory scoped to your account, kept separate from every other user's uploads.

## Related Guides

- [Sort Gallery Photos](./sort-gallery-photos.md) - Find your uploads once they're in the gallery
- [Like and Favorite Photos](./like-favorite-photos.md) - Interact with photos after uploading
- [Upload and Manage Profile Pictures](./upload-profile-picture.md) - A different feature: this page is for gallery photos, not your account's profile picture
