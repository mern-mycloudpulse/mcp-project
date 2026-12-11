'use client';

import { useCallback, useEffect, useState, type ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  eager?: boolean;
};

export function LazyImage({ eager = false, className = '', onLoad, alt = '', src, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);

  const markLoaded = useCallback(() => setLoaded(true), []);

  const handleRef = useCallback((image: HTMLImageElement | null) => {
    if (!image) return;
    if (image.complete && image.naturalWidth > 0) markLoaded();
  }, [markLoaded]);

  // Mobile Safari often skips onLoad for cached SVGs; force-reveal so icons are not stuck at opacity 0.
  useEffect(() => {
    if (loaded || typeof src !== 'string' || !src.endsWith('.svg')) return;
    const id = window.setTimeout(() => setLoaded(true), 400);
    return () => window.clearTimeout(id);
  }, [loaded, src]);

  return (
    <img
      ref={handleRef}
      {...rest}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`lazy-img${loaded ? ' is-loaded' : ''}${className ? ` ${className}` : ''}`}
      onLoad={(e) => {
        markLoaded();
        onLoad?.(e);
      }}
      onError={markLoaded}
    />
  );
}
