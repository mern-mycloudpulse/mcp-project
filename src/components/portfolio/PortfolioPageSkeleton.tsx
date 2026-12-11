export function PortfolioPageSkeleton() {
  return (
    <div className="pf-page-skel" aria-busy="true" aria-live="polite">
      <div className="pf-page-skel-hero">
        <div className="wrap">
          <div className="skel-line skel-title" />
          <div className="skel-line skel-sub" />
          <div className="skel-line skel-sub" style={{ width: '40%' }} />
        </div>
      </div>
      <div className="wrap" style={{ padding: '40px 0 72px' }}>
        <div className="skel-grid">
          {Array.from({ length: 6 }, (_, i) => (
            <div className="skel-card" key={`pf-skel-${i}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
