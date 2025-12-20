/**
 * Image loading utility for better performance
 */

// Cache for loaded images
const imageCache = new Map();

/**
 * Load an image with caching and lazy loading
 * @param {string} src - Image source URL
 * @returns {Promise<HTMLImageElement>} - Loaded image element
 */
export const loadImage = (src) => {
  // Return cached image if available
  if (imageCache.has(src)) {
    return Promise.resolve(imageCache.get(src));
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    
    // Set loading attributes for better performance
    img.loading = "lazy";
    img.decoding = "async";
    
    img.onload = () => {
      // Cache the loaded image
      imageCache.set(src, img);
      resolve(img);
    };
    
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${src}`));
    };
    
    img.src = src;
  });
};

/**
 * Preload critical images
 * @param {string[]} imageUrls - Array of image URLs to preload
 */
export const preloadImages = (imageUrls) => {
  imageUrls.forEach(url => {
    // Create low priority preload link
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = url;
    link.fetchPriority = 'low';
    document.head.appendChild(link);
  });
};

/**
 * Optimize image loading with intersection observer
 * @param {HTMLElement} element - Element to observe
 * @param {string} src - Image source
 * @param {string} placeholder - Placeholder image source
 */
export const lazyLoadImage = (element, src, placeholder = null) => {
  // Set placeholder if provided
  if (placeholder) {
    element.src = placeholder;
  }

  // Create intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Load actual image
        const img = entry.target;
        img.src = src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px 0px', // Load 50px before entering viewport
    threshold: 0.01
  });

  observer.observe(element);
  return observer;
};

export default {
  loadImage,
  preloadImages,
  lazyLoadImage
};