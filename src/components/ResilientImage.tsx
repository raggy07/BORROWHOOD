import { useState } from 'react';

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
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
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

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
