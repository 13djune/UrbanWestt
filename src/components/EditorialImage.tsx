import { useEffect, useRef, useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackMeta?: string;
  surface?: 'dark' | 'light';
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  sizes?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'URBAN_WESTT',
  fallbackMeta = 'ARCHIVO TEXTIL',
  surface = 'dark',
  loading = 'lazy',
  fetchPriority,
  width,
  height,
  sizes,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed) {
    const bgClass =
      surface === 'light'
        ? 'bg-neutral-100 text-black border border-black'
        : 'bg-neutral-950 text-white border border-neutral-800';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col justify-between p-4 sm:p-6 ${bgClass}`}
      >
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider opacity-70">
          {fallbackMeta}
        </span>
        <span className="font-display text-base sm:text-xl uppercase tracking-tight leading-none">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-200 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
