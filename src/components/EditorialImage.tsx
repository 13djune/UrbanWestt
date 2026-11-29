import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackMeta?: string;
  surface?: 'dark' | 'light';
  loading?: 'lazy' | 'eager';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'URBAN_WESTT',
  fallbackMeta = 'ARCHIVO TEXTIL',
  surface = 'dark',
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const bgClass =
      surface === 'light'
        ? 'bg-neutral-100 text-black border border-black'
        : 'bg-neutral-950 text-white border border-neutral-800';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col justify-between p-6 ${bgClass}`}
      >
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-70">
          {fallbackMeta}
        </span>
        <span className="font-display text-xl uppercase tracking-tight leading-none">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
