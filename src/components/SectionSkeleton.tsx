type Props = {
  variant?: 'default' | 'grid' | 'partners' | 'tech';
  className?: string;
};

export function SectionSkeleton({ variant = 'default', className = '' }: Props) {
  return (
    <div className={`section-skel section-skel-${variant}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <div className="wrap">
        <div className="skel-line skel-title" />
        <div className="skel-line skel-sub" />
        {variant === 'grid' || variant === 'default' ? (
          <div className="skel-grid">
            {Array.from({ length: variant === 'grid' ? 6 : 4 }).map((_, i) => (
              <div className="skel-card" key={i} />
            ))}
          </div>
        ) : null}
        {variant === 'partners' ? (
          <div className="skel-partners">
            <div className="skel-card" />
            <div className="skel-card" />
            <div className="skel-card" />
          </div>
        ) : null}
        {variant === 'tech' ? (
          <div className="skel-tech">
            {Array.from({ length: 14 }).map((_, i) => (
              <div className="skel-chip" key={i} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
