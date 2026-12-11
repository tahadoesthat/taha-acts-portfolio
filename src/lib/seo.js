/**
 * Small document metadata helper.
 *
 * Route-specific titles, canonical URLs, and social tags are applied at
 * runtime so the site works on any host (Amplify, a Cloudflare proxy, or a
 * custom domain) without rebuilding. Static tags in index.html remain the
 * fallback for crawlers that do not execute JavaScript.
 */

const META_TAGS = Object.freeze([
  ['name', 'description'],
  ['name', 'robots'],
  ['property', 'og:url'],
  ['property', 'og:title'],
  ['property', 'og:description'],
  ['property', 'og:image'],
  ['name', 'twitter:title'],
  ['name', 'twitter:description'],
  ['name', 'twitter:image'],
]);

const DEFAULT_IMAGE_PATH = '/taha-acts-logo.png';

function findMeta(attribute, key) {
  return document.head.querySelector(`meta[${attribute}="${key}"]`);
}

function setMeta(attribute, key, content) {
  let element = findMeta(attribute, key);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
  return element;
}

function removeMeta(attribute, key) {
  findMeta(attribute, key)?.remove();
}

function findCanonical() {
  return document.head.querySelector('link[rel="canonical"]');
}

function setCanonical(href) {
  let link = findCanonical();
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
  return link;
}

/**
 * Apply page metadata and return a cleanup function that restores the
 * previous values (important for React StrictMode and future client routing).
 *
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.description
 * @param {string} [options.path]
 * @param {boolean} [options.canonical]
 * @param {string} [options.robots]
 * @param {string} [options.imagePath]
 * @returns {() => void}
 */
export function applyPageMeta({
  title,
  description,
  path = '/',
  canonical = true,
  robots,
  imagePath = DEFAULT_IMAGE_PATH,
}) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {};
  }

  const origin = window.location.origin;
  const pageUrl = `${origin}${path}`;
  const imageUrl = `${origin}${imagePath}`;

  const snapshot = {
    title: document.title,
    canonical: findCanonical()?.getAttribute('href') ?? null,
    meta: META_TAGS.map(([attribute, key]) => ({
      attribute,
      key,
      content: findMeta(attribute, key)?.getAttribute('content') ?? null,
    })),
  };

  document.title = title;
  setMeta('name', 'description', description);

  if (canonical) {
    setCanonical(pageUrl);
  } else {
    findCanonical()?.remove();
  }

  setMeta('property', 'og:url', pageUrl);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:image', imageUrl);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', imageUrl);

  if (robots) {
    setMeta('name', 'robots', robots);
  }

  return () => {
    document.title = snapshot.title;

    if (snapshot.canonical === null) {
      findCanonical()?.remove();
    } else {
      setCanonical(snapshot.canonical);
    }

    for (const { attribute, key, content } of snapshot.meta) {
      if (content === null) {
        removeMeta(attribute, key);
      } else {
        setMeta(attribute, key, content);
      }
    }
  };
}
