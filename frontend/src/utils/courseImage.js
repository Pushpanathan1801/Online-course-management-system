/**
 * Course Thumbnail & Fallback Image Utility
 * 
 * Provides topic-based fallback images for courses when an image URL is missing,
 * invalid (such as a YouTube video link), or fails to load over the network.
 */

// Reliable topic-specific imagery
export const TOPIC_IMAGES = {
  python: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
  javascript: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop&q=80',
  java: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
  react: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
  web: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
  datascience: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
  cybersecurity: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
  cloud: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
  default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
};

// Offline-ready SVG gradients as secondary fallbacks
const TOPIC_COLORS = {
  python: { bg1: '#1e3a8a', bg2: '#3b82f6', label: 'PYTHON' },
  javascript: { bg1: '#854d0e', bg2: '#eab308', label: 'JAVASCRIPT' },
  java: { bg1: '#991b1b', bg2: '#ef4444', label: 'JAVA' },
  react: { bg1: '#0e7490', bg2: '#06b6d4', label: 'REACT' },
  web: { bg1: '#0f766e', bg2: '#14b8a6', label: 'WEB DEV' },
  datascience: { bg1: '#431407', bg2: '#ea580c', label: 'DATA SCIENCE' },
  cybersecurity: { bg1: '#111827', bg2: '#374151', label: 'SECURITY' },
  cloud: { bg1: '#1e293b', bg2: '#64748b', label: 'CLOUD' },
  default: { bg1: '#0f172a', bg2: '#2563eb', label: 'COURSE' }
};

/**
 * Generate an offline SVG data URI in case remote CDN fails or is blocked
 */
export const getSvgFallback = (topic = 'default', title = '') => {
  const conf = TOPIC_COLORS[topic] || TOPIC_COLORS.default;
  const cleanTitle = (title || conf.label).slice(0, 32).replace(/[<>&"]/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${conf.bg1}"/>
        <stop offset="100%" stop-color="${conf.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="700" cy="80" r="180" fill="rgba(255,255,255,0.06)"/>
    <circle cx="100" cy="380" r="140" fill="rgba(0,0,0,0.15)"/>
    <rect x="60" y="60" width="100" height="32" rx="16" fill="rgba(255,255,255,0.18)"/>
    <text x="110" y="81" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="1">${conf.label}</text>
    <text x="60" y="240" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="34" font-weight="800" fill="#ffffff">${cleanTitle}</text>
    <text x="60" y="280" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="18" fill="rgba(255,255,255,0.75)">Online Course Management System</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Detect the programming or technology topic from course title and category
 */
export const detectCourseTopic = (title = '', category = '') => {
  const catStr = typeof category === 'string' ? category : (category?.name || category?.slug || '');
  const text = `${title} ${catStr}`.toLowerCase();

  if (/\b(python|django|flask|fastapi|pandas|numpy)\b/.test(text)) {
    return 'python';
  }
  if (/\b(react|reactjs|nextjs|redux)\b/.test(text)) {
    return 'react';
  }
  if (/\b(javascript|js|node|nodejs|express|typescript|ts|vue|angular)\b/.test(text)) {
    return 'javascript';
  }
  if (/\b(java|spring|springboot|hibernate|jvm)\b/.test(text) && !text.includes('javascript')) {
    return 'java';
  }
  if (/\b(html|css|tailwind|bootstrap|web dev|frontend|front-end|web-development)\b/.test(text)) {
    return 'web';
  }
  if (/\b(data science|data-science|ai|machine learning|deep learning|neural|analytics)\b/.test(text)) {
    return 'datascience';
  }
  if (/\b(security|cyber|cybersecurity|ethical hack|pentest|infosec)\b/.test(text)) {
    return 'cybersecurity';
  }
  if (/\b(cloud|aws|azure|gcp|devops|docker|kubernetes)\b/.test(text)) {
    return 'cloud';
  }

  return 'default';
};

/**
 * Get the appropriate fallback image URL based on title and category
 */
export const getCourseFallbackImage = (title = '', category = '') => {
  const topic = detectCourseTopic(title, category);
  return TOPIC_IMAGES[topic] || TOPIC_IMAGES.default;
};

/**
 * Verify whether a URL points to a direct image rather than a webpage (e.g. YouTube watch link)
 */
export const isValidImageUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  // Explicitly reject video player / sharing webpage URLs
  if (/(?:youtube\.com|youtu\.be|vimeo\.com)/i.test(trimmed)) {
    return false;
  }

  // Local uploads or data URIs
  if (trimmed.startsWith('/uploads/') || trimmed.startsWith('data:image/')) {
    return true;
  }

  // Check valid http/https protocol
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * Get the initial course image URL:
 * - If the course has a valid image URL, returns that URL.
 * - If missing, invalid (e.g. YouTube video URL), or empty, returns the topic-relevant fallback image.
 *
 * Supports calling as getCourseImage(course) or getCourseImage(thumbnail, title, category)
 */
export const getCourseImage = (courseOrThumbnail, title = '', category = '') => {
  let url = '';
  let courseTitle = title;
  let courseCategory = category;

  if (typeof courseOrThumbnail === 'object' && courseOrThumbnail !== null) {
    url = courseOrThumbnail.thumbnail;
    courseTitle = courseOrThumbnail.title || title;
    courseCategory = courseOrThumbnail.category || category;
  } else {
    url = courseOrThumbnail;
  }

  if (isValidImageUrl(url)) {
    return url.trim();
  }

  return getCourseFallbackImage(courseTitle, courseCategory);
};

/**
 * Robust image error handler to attach to <img onError={...}> or <CardMedia onError={...}>
 * Prevents broken image icons by first trying the topic Unsplash fallback,
 * and if that fails, instantly falling back to an in-memory SVG gradient.
 */
export const handleCourseImageError = (e, title = '', category = '') => {
  const target = e.currentTarget || e.target;
  if (!target) return;

  const topic = detectCourseTopic(title, category);
  const primaryFallback = TOPIC_IMAGES[topic] || TOPIC_IMAGES.default;

  // If current src is not already the primary fallback, switch to it
  if (target.src !== primaryFallback) {
    target.src = primaryFallback;
  } else {
    // If even the primary remote fallback fails, use the offline SVG data-uri
    target.src = getSvgFallback(topic, title);
  }
};
