/**
 * Utility functions for YouTube URLs and embedding.
 */

/**
 * Extract YouTube Video ID from various YouTube URL formats.
 * Supports:
 * - https://www.youtube.com/watch?v=VIDEO_ID (with or without timestamps, query params)
 * - https://youtube.com/watch?v=VIDEO_ID
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - https://www.youtube.com/v/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - Direct 11-character video ID
 *
 * @param {string} url - The YouTube URL or video ID string
 * @returns {string|null} - 11-character YouTube video ID or null if invalid
 */
export const getYouTubeVideoId = (url) => {
  if (!url || typeof url !== 'string') return null;
  const cleanUrl = url.trim();
  if (!cleanUrl) return null;

  // Regex matching various YouTube URL patterns
  const regExp = /(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = cleanUrl.match(regExp);

  return match && match[1] ? match[1] : null;
};

/**
 * Convert a YouTube URL or Video ID to a standard embed URL.
 *
 * @param {string} url - The YouTube URL or video ID
 * @returns {string|null} - "https://www.youtube.com/embed/VIDEO_ID" or null if invalid
 */
export const getYouTubeEmbedUrl = (url) => {
  const videoId = getYouTubeVideoId(url);
  if (!videoId) return null;
  return `https://www.youtube.com/embed/${videoId}`;
};

/**
 * Check whether a string is a valid YouTube URL or video ID.
 *
 * @param {string} url - The YouTube URL to test
 * @returns {boolean} - true if valid, false otherwise
 */
export const isValidYouTubeUrl = (url) => {
  return Boolean(getYouTubeVideoId(url));
};
