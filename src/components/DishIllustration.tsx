import React, { useState } from 'react';
import { getDishPhotoPath } from '../data/dishPhotos';
import { getDishSvgMarkup } from '../utils/dishSvgArt';

interface DishIllustrationProps {
  dishId: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const DishIllustration: React.FC<DishIllustrationProps> = ({
  dishId,
  alt,
  className = '',
  priority = false,
}) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photoPath = getDishPhotoPath(dishId);

  const resolvedSrc =
    !photoFailed && photoPath
      ? photoPath
      : `data:image/svg+xml;utf8,${encodeURIComponent(getDishSvgMarkup(dishId))}`;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={720}
      height={540}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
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
