import React, { useEffect, useState } from 'react';
import { getDishPhotoPath } from '../data/dishPhotos';

const PLACEHOLDER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23FAF7F2'/%3E%3C/svg%3E";

interface DishIllustrationProps {
  dishId: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const DishIllustration: React.FC<DishIllustrationProps> = React.memo(
  ({ dishId, alt, className = '', priority = false }) => {
    const [failedDishId, setFailedDishId] = useState<string | null>(null);
    const [fallback, setFallback] = useState<{ dishId: string; src: string } | null>(null);
    const photoPath = getDishPhotoPath(dishId);
    const photoFailed = failedDishId === dishId;

    useEffect(() => {
      if (photoPath && !photoFailed) return;
      let active = true;
      import('../utils/dishSvgArt')
        .then((mod) => {
          if (active) {
            setFallback({
              dishId,
              src: `data:image/svg+xml;utf8,${encodeURIComponent(mod.getDishSvgMarkup(dishId))}`,
            });
          }
        })
        .catch(() => {});
      return () => {
        active = false;
      };
    }, [dishId, photoFailed, photoPath]);

    const fallbackSrc = fallback?.dishId === dishId ? fallback.src : null;
    const resolvedSrc = !photoFailed && photoPath ? photoPath : fallbackSrc ?? PLACEHOLDER_SVG;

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
            setFailedDishId(dishId);
          }
        }}
        className={`w-full h-full object-cover select-none block ${className}`}
      />
    );
  }
);

DishIllustration.displayName = 'DishIllustration';
