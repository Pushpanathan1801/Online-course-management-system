// Video Map for instructional videos
export const DEFAULT_LANGUAGE_VIDEOS = {};

/**
 * Normalizes text for topic detection
 */
const cleanText = (str) => (str || '').toLowerCase().replace(/[-_]/g, ' ');

/**
 * Resolves the appropriate instructional video URL for a lesson based on selected language
 * @param {Object} lesson - Lesson object
 * @param {Object} course - Course object
 * @param {string} langCode - Language code ('ta', 'en', 'hi')
 * @returns {string|null} - Resolved video URL
 */
export const resolveLessonVideo = (lesson, course, langCode = 'en') => {
  if (!lesson) return null;

  const validLang = ['ta', 'en', 'hi'].includes(langCode) ? langCode : 'en';

  // 1. If lesson.contentUrl is JSON, check if the requested language is present
  if (lesson.contentUrl && typeof lesson.contentUrl === 'string' && lesson.contentUrl.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(lesson.contentUrl);
      if (parsed[validLang] && parsed[validLang].trim()) {
        return parsed[validLang].trim();
      }
      return null; // Not available in requested language
    } catch (e) {
      console.warn('Failed to parse lesson multi-language video JSON', e);
    }
  }

  // 2. Direct string contentUrl fallback:
  // Map it strictly to the course's own language (ta, en, or hi)
  if (lesson.contentUrl && !lesson.contentUrl.trim().startsWith('{')) {
    const rawUrl = lesson.contentUrl.trim();
    const courseLang = (course?.language || '').toLowerCase();
    const courseLangCode = courseLang.startsWith('ta') ? 'ta'
      : courseLang.startsWith('hi') ? 'hi'
      : 'en';

    if (validLang === courseLangCode) {
      return rawUrl;
    }
  }

  return null;
};

/**
 * Returns list of language options that actually have a video available for this lesson
 * @param {Object} lesson
 * @param {Object} course
 * @returns {Array} List of available language objects
 */
export const getAvailableLessonLanguages = (lesson, course) => {
  if (!lesson) return [];
  const candidateLangs = [
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' }
  ];

  const available = [];
  for (const lang of candidateLangs) {
    const url = resolveLessonVideo(lesson, course, lang.code);
    if (url && url.trim()) {
      available.push({ ...lang, videoUrl: url.trim() });
    }
  }

  if (available.length === 0 && lesson.contentUrl && !lesson.contentUrl.trim().startsWith('{')) {
    const courseLangCode = (course?.language || '').toLowerCase().startsWith('ta') ? 'ta'
      : (course?.language || '').toLowerCase().startsWith('hi') ? 'hi'
      : (course?.language || '').toLowerCase().startsWith('en') ? 'en'
      : null;
    const matchedLang = candidateLangs.find((language) => language.code === courseLangCode);
    if (matchedLang) available.push({ ...matchedLang, videoUrl: lesson.contentUrl.trim() });
  }

  return available;
};

/**
 * Extracts all language video URLs from lesson contentUrl
 */
export const parseLessonVideoUrls = (contentUrl) => {
  if (!contentUrl) return { en: '', ta: '', hi: '' };
  if (typeof contentUrl === 'string' && contentUrl.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(contentUrl);
      return {
        en: parsed.en || '',
        ta: parsed.ta || '',
        hi: parsed.hi || ''
      };
    } catch (e) {}
  }
  return { en: contentUrl || '', ta: '', hi: '' };
};
