import { useEffect, useState } from 'react';
import { FALLBACK_IMAGE_URL } from '../data/catalog';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'photo_camera',
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'error'>(() =>
    src ? 'primary' : 'fallback'
  );

  useEffect(() => {
    setStage(src ? 'primary' : 'fallback');
  }, [src]);

  if (stage === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-light-surface-container-low flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center"
      >
        <span
          className="material-symbols-outlined text-3xl text-light-on-surface-variant"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2 max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  const activeSrc = stage === 'primary' ? src : FALLBACK_IMAGE_URL;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        setStage((prev) => (prev === 'primary' ? 'fallback' : 'error'));
      }}
      className={className}
    />
  );
}
