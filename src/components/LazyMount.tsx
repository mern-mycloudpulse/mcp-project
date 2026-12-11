'use client';

import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
  rootMargin?: string;
  minHeight?: number | string;
  className?: string;
};

export function LazyMount({
  children,
  fallback,
  rootMargin = '140px 0px',
  minHeight,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setReady(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      className={`lazy-mount${ready ? ' is-ready' : ''}${className ? ` ${className}` : ''}`}
      style={minHeight && !ready ? { minHeight } : undefined}
    >
      {ready ? (
        <Suspense fallback={<div style={{ minHeight }}>{fallback}</div>}>
          {children}
        </Suspense>
      ) : fallback}
    </div>
  );
}
