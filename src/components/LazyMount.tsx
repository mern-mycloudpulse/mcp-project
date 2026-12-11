import { Suspense, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
  /** Kept for call-site compatibility; sections now render on the server. */
  rootMargin?: string;
  minHeight?: number | string;
  className?: string;
};

/**
 * Server-renders below-the-fold sections so their content is in the initial HTML
 * for crawlers and no-JS visitors. Section code still splits through `lazy()` + Suspense.
 */
export function LazyMount({ children, fallback, minHeight, className = '' }: Props) {
  return (
    <div className={`lazy-mount is-ready${className ? ` ${className}` : ''}`}>
      <Suspense fallback={<div style={{ minHeight }}>{fallback}</div>}>
        {children}
      </Suspense>
    </div>
  );
}
