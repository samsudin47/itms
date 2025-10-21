/**
 * Image utilities for the application
 */

// Generate a placeholder image URL using a reliable service
export const getPlaceholderImage = (width = 150, height = 150, seed = 'user') => {
  // Using Picsum for reliable placeholder images
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
};

// Generate avatar placeholder with initials
export const getAvatarPlaceholder = (name = 'User', size = 150) => {
  const initials = name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
  
  // Using UI Avatars service for consistent avatar generation
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&size=${size}&background=9333ea&color=ffffff&bold=true&rounded=true`;
};

// Fallback image when images fail to load
export const getFallbackImage = (size = 150) => {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 24 24' fill='none' stroke='%239333ea' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E`;
};

// Image component with fallback
export const ImageWithFallback = ({ src, alt, className, fallbackSrc, onError: customOnError, ...props }) => {
  const handleError = (e) => {
    // Call custom error handler if provided
    if (customOnError) {
      customOnError(e);
    }
    
    // Try fallback first, then default SVG
    if (fallbackSrc && e.target.src !== fallbackSrc) {
      e.target.src = fallbackSrc;
    } else if (e.target.src !== getFallbackImage(150)) {
      e.target.src = getFallbackImage(150);
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
};
