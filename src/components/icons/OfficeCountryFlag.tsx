export function OfficeCountryFlag({ country, className }: { country: 'india' | 'canada'; className?: string }) {
  return country === 'india' ? (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true">
      <path fill="#ff9933" d="M0 0h30v7H0z" />
      <path fill="#fff" d="M0 7h30v6H0z" />
      <path fill="#138808" d="M0 13h30v7H0z" />
      <circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" strokeWidth="0.6" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d="M15 10v-2.5" stroke="#000080" strokeWidth="0.2" transform={`rotate(${i * 15} 15 10)`} />
        ))}
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true">
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#d80621" d="M0 0h7.5v20H0zM22.5 0H30v20h-7.5zM15 3l1.2 2.5 1.3-.7-.5 4 2-1 .5 1.2 2-.3-.8 2 1 .7-4.4 3.5.5 1.3-3-.5.2 3h-1l.2-3-3 .5.5-1.3-4.4-3.5 1-.7-.8-2 2 .3.5-1.2 2 1-.5-4 1.3.7z" />
    </svg>
  );
}
