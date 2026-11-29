import React, { useState } from 'react';
import { getDishPhotoPath } from '../data/dishPhotos';
import { getDishSvgMarkup } from '../utils/dishSvgArt';

interface DishIllustrationProps {
  dishId: string;
  alt: string;
  className?: string;
}

export const DishIllustration: React.FC<DishIllustrationProps> = ({
  dishId,
  alt,
  className = '',
}) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photoPath = getDishPhotoPath(dishId);
  const svgMarkup = getDishSvgMarkup(dishId);
  const svgFallbackUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;

  const resolvedSrc = !photoFailed && photoPath ? photoPath : svgFallbackUri;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!photoFailed) {
          setPhotoFailed(true);
        }
      }}
      className={`w-full h-full object-cover select-none block ${className}`}
    />
  );
};
