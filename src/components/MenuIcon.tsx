type IconPaths = Record<string, readonly string[]>;

const iconPaths: IconPaths = {
  grid: ['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
  watch: ['M9 2h6l1 4H8zM8 18h8l-1 4H9z', 'M7 6h10v12H7z'],
  dumbbell: ['M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10'],
  clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', 'M12 7v5l3 2'],
  utensils: ['M6 3v7M3 3v5c0 2 6 2 6 0V3M6 10v11M16 3v18M16 3c4 2 4 8 0 10'],
  hardHat: ['M4 14a8 8 0 0 1 16 0M3 14h18v4H3zM9 4v6M15 4v6'],
  landmark: ['M3 9h18L12 3zM5 10v8M9 10v8M15 10v8M19 10v8M3 21h18'],
  ev: ['M5 15h14l-2-6H7zM7 15v3M17 15v3M9 18h6', 'M13 4l-3 5h4l-3 5'],
  truck: ['M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4'],
  sprout: ['M12 21v-9M12 12c0-5-4-7-8-7 0 5 3 7 8 7M12 15c0-5 4-7 8-7 0 5-3 7-8 7'],
  car: ['M4 15h16l-2-7H6zM5 15v3M19 15v3M8 18h8M7 12h2M15 12h2'],
  wallet: ['M4 6h15v13H4zM4 8V5h12M15 11h6v4h-6z'],
  clapper: ['M4 8h16v12H4zM4 8l3-5h4L8 8M12 8l3-5h4l-3 5'],
  graduation: ['M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5M21 9v6'],
  calendar: ['M4 5h16v16H4zM8 3v4M16 3v4M4 10h16'],
  factory: ['M3 21V10l6-4v4l6-4v15zM15 10h6v11M7 15h2M11 15h2M7 18h2M11 18h2'],
  zap: ['M13 2 5 14h7l-1 8 8-12h-7z'],
  play: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', 'm10 8 6 4-6 4z'],
  bike: ['M6 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8M18 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8M6 15l4-7h4l4 7M9 12h7M9 5h3'],
  package: ['M4 7 12 3l8 4-8 4zM4 7v10l8 4 8-4V7M12 11v10'],
  gamepad: ['M6 8h12l3 9-3 2-4-3h-4l-4 3-3-2zM8 11v4M6 13h4M16 12h.01M18 14h.01'],
  cart: ['M3 4h2l2 11h10l3-7H6M9 20h.01M17 20h.01'],
  plane: ['M3 13l8-2 4-8 2 1-2 7 6 3 4-1 1 2-3 3-1 5 2-1 1-6-4-3z'],
  building: ['M5 21V5h10v16M15 10h4v11M8 8h4M8 12h4M8 16h4M9 21v-2h2v2'],
  newspaper: ['M4 5h14v14H4zM18 8h2v11H7M7 8h4v4H7zM13 8h2M13 11h2M7 15h8'],
  users: ['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21c0-4 3-6 6-6s6 2 6 6M17 11a3 3 0 1 0 0-6M16 15c3 0 5 2 5 5'],
  handHeart: ['M3 12h4l3 7h6l5-5-2-2-4 3-3-6H7M14 6c1-3 5-2 5 1 0 3-5 5-5 5s-5-2-5-5c0-3 4-4 5-1'],
  store: ['M4 9h16l-2-5H6zM5 9v11h14V9M9 20v-6h6v6'],
  radio: ['M5 19h14M8 16a6 6 0 0 1 8 0M10 13a3 3 0 0 1 4 0M12 9v12'],
  rocket: ['M8 16c-3 0-5 2-5 5 3 0 5-2 5-5M9 15l-2-4 6-8 4 1 1 4-8 6zM14 7h.01'],
  heartPulse: ['M3 12h4l2-4 3 8 2-4h7M5 6c-3 2-2 7 1 10l6 5 6-5c3-3 4-8 1-10-3-2-6 0-7 2-1-2-4-4-7-2'],
  heart: ['M19.5 12.6c1.2-1.2 2.5-2.6 2.5-4.6A4.5 4.5 0 0 0 12 5.2 4.5 4.5 0 0 0 2 8c0 2 1.3 3.4 2.5 4.6L12 20z'],
  box: ['M4 7 12 3l8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'],
  pen: ['M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'],
  smartphone: ['M7 2h10v20H7zM10 5h4M11 19h2'],
  code: ['m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16'],
  shieldCheck: ['M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6zM8 12l3 3 5-6'],
  git: ['M6 3v12a3 3 0 1 0 2 0V8h8M16 5v6M13 8h6'],
  clipboard: ['M7 5h10v16H7zM9 5V3h6v2M10 10h4M10 14h4'],
  server: ['M4 4h16v6H4zM4 14h16v6H4zM7 7h.01M7 17h.01M10 7h7M10 17h7'],
  cloud: ['M6 18h12a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.5 4.5 0 0 0-1 9'],
  shield: ['M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6z'],
  link: ['M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2'],
  cpu: ['M8 8h8v8H8zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'],
  glasses: ['M3 12h3l2-4h8l2 4h3M6 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M18 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M10 14h4'],
  briefcase: ['M4 7h16v13H4zM9 7V4h6v3M4 12h16M10 12v2h4v-2'],
  messages: ['M4 5h16v11H9l-5 4zM8 9h8M8 12h5'],
  database: ['M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3M4 6v6c0 2 4 3 8 3s8-1 8-3V6M4 12v6c0 2 4 3 8 3s8-1 8-3v-6'],
  chart: ['M4 20V10M10 20V4M16 20v-7M22 20H2'],
  bot: ['M7 8h10v10H7zM9 12h.01M15 12h.01M10 15h4M12 8V5M10 3h4M4 11h3M17 11h3'],
  brain: ['M9 4a3 3 0 0 0-5 3 3 3 0 0 0 0 5 3 3 0 0 0 3 5c0 3 3 5 5 3V5c0-3-3-4-3-1M15 4a3 3 0 0 1 5 3 3 3 0 0 1 0 5 3 3 0 0 1-3 5c0 3-3 5-5 3'],
  sparkles: ['M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z'],
  upload: ['M12 16V5M8 9l4-4 4 4M5 15v5h14v-5'],
  plug: ['M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4'],
  network: ['M12 3v5M6 21v-5h12v5M6 16v-4h12v4M12 8v4M3 21h6M15 21h6'],
  wand: ['M4 20 17 7l-4-4L3 13zM14 6l4 4M19 3v2M22 6h-2M18 12v2'],
  book: ['M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z'],
  terminal: ['M4 5h16v14H4zM7 9l3 3-3 3M12 15h5'],
  video: ['M4 6h11v12H4zM15 10l5-3v10l-5-3z'],
};

export function MenuIcon({ name }: { name: string }) {
  const paths = iconPaths[name] ?? iconPaths.grid;

  return (
    <span className="mega-menu-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        {paths.map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>
    </span>
  );
}
