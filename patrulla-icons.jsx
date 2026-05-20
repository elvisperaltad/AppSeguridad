// Patrulla — Phosphor-style stroked icons (24x24 base)
// All icons render currentColor; size via `size` prop.

const ico = (paths, vb = "0 0 24 24") => ({ size = 20, strokeWidth = 1.6, style, ...rest } = {}) => (
  <svg
    width={size}
    height={size}
    viewBox={vb}
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0, ...style }}
    {...rest}
  >
    {paths}
  </svg>
);

const Icons = {
  shield: ico(<>
    <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
  </>),
  shieldCheck: ico(<>
    <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </>),
  user: ico(<>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5" />
  </>),
  users: ico(<>
    <circle cx="9" cy="9" r="3" />
    <path d="M3 19c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5" />
    <path d="M16 5.5a3 3 0 0 1 0 6" />
    <path d="M18 14.5c2 .6 3.3 2 4 4.5" />
  </>),
  lock: ico(<>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
  </>),
  eye: ico(<>
    <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
    <circle cx="12" cy="12" r="3" />
  </>),
  bell: ico(<>
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </>),
  chat: ico(<>
    <path d="M4 5h16v11h-9l-5 4v-4H4V5Z" />
  </>),
  sos: ico(<>
    <path d="M12 2v3" />
    <path d="m4.2 5.6 2.1 2.1" />
    <path d="m17.7 7.7 2.1-2.1" />
    <circle cx="12" cy="14" r="6.5" />
    <path d="M9.5 13h5M9.5 15h5" />
  </>),
  alert: ico(<>
    <path d="M12 3 2 20h20L12 3Z" />
    <path d="M12 10v5" />
    <circle cx="12" cy="17.5" r=".5" fill="currentColor" />
  </>),
  pin: ico(<>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </>),
  clipboard: ico(<>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
    <path d="M9 10h6M9 14h6M9 18h4" />
  </>),
  check: ico(<>
    <path d="m5 12 5 5 9-10" />
  </>),
  checkSquare: ico(<>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="m8 12 3 3 5-6" />
  </>),
  square: ico(<>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
  </>),
  camera: ico(<>
    <path d="M3.5 7.5h3.2l1.6-2.5h7.4l1.6 2.5h3.2v11.5H3.5V7.5Z" />
    <circle cx="12" cy="13" r="3.5" />
  </>),
  signature: ico(<>
    <path d="M4 17c2-1 3-3 3-5s-1-3-2-3-1.5 1-1 2 3 4 5 4 2-2 2-3" />
    <path d="M14 14c1.5-1.5 3-3 4-3s1 1 0 2-2 1-1 2 1 1 3 0" />
    <path d="M3 21h18" />
  </>),
  route: ico(<>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="18" cy="18" r="2.5" />
    <path d="M6 8.5v3.5a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4" strokeDasharray="3 3" />
  </>),
  clock: ico(<>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>),
  arrowRight: ico(<>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </>),
  arrowLeft: ico(<>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </>),
  chevronRight: ico(<>
    <path d="m9 6 6 6-6 6" />
  </>),
  chevronDown: ico(<>
    <path d="m6 9 6 6 6-6" />
  </>),
  plus: ico(<>
    <path d="M12 5v14M5 12h14" />
  </>),
  x: ico(<>
    <path d="m6 6 12 12M18 6 6 18" />
  </>),
  menu: ico(<>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </>),
  search: ico(<>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4-4" />
  </>),
  filter: ico(<>
    <path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z" />
  </>),
  download: ico(<>
    <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
  </>),
  pdf: ico(<>
    <path d="M7 3h7l4 4v14H7V3Z" />
    <path d="M14 3v4h4" />
    <path d="M9 14h1a1.5 1.5 0 0 0 0-3H9v6M13 11v6h1a2 2 0 0 0 0-4 2 2 0 0 0 0-2h-1Z" strokeWidth="1.2" />
  </>),
  excel: ico(<>
    <path d="M7 3h7l4 4v14H7V3Z" />
    <path d="M14 3v4h4" />
    <path d="m10 12 4 5M14 12l-4 5" strokeWidth="1.2" />
  </>),
  map: ico(<>
    <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" />
    <path d="M9 4v16M15 6v16" />
  </>),
  battery: ico(<>
    <rect x="3" y="8" width="16" height="8" rx="1.5" />
    <path d="M20 11v2" />
  </>),
  wifi: ico(<>
    <path d="M2 9a14 14 0 0 1 20 0M5 12.5a9 9 0 0 1 14 0M8.5 16a4.5 4.5 0 0 1 7 0" />
    <circle cx="12" cy="19" r=".8" fill="currentColor" />
  </>),
  signal: ico(<>
    <path d="M3 20h2v-3H3v3ZM8 20h2v-7H8v7ZM13 20h2v-11h-2v11ZM18 20h2V4h-2v16Z" stroke="none" fill="currentColor" />
  </>),
  power: ico(<>
    <path d="M12 4v8" />
    <path d="M7 7a7 7 0 1 0 10 0" />
  </>),
  send: ico(<>
    <path d="m4 12 16-8-6 17-3-7-7-2Z" />
  </>),
  flag: ico(<>
    <path d="M5 21V4M5 4h13l-2 4 2 4H5" />
  </>),
  drag: ico(<>
    <circle cx="9" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="18" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="18" r="1" fill="currentColor" stroke="none" />
  </>),
  settings: ico(<>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </>),
  logout: ico(<>
    <path d="M14 4h5v16h-5" />
    <path d="M10 8 6 12l4 4M6 12h10" />
  </>),
  refresh: ico(<>
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </>),
  trash: ico(<>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13" />
  </>),
  edit: ico(<>
    <path d="m4 20 1-5L17 3l4 4L9 19l-5 1Z" />
  </>),
  car: ico(<>
    <path d="M4 16v-3l2-5h12l2 5v3" />
    <path d="M4 16h16v3H4z" />
    <circle cx="8" cy="17.5" r="1.5" />
    <circle cx="16" cy="17.5" r="1.5" />
  </>),
  building: ico(<>
    <path d="M4 21V5l8-2v18" />
    <path d="M12 21V9l8 2v10" />
    <path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2" />
  </>),
  calendar: ico(<>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M8 3v4M16 3v4M3.5 10h17" />
  </>),
  more: ico(<>
    <circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none" />
  </>),
  flash: ico(<>
    <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />
  </>),
  qr: ico(<>
    <rect x="3.5" y="3.5" width="6" height="6" rx="1" />
    <rect x="14.5" y="3.5" width="6" height="6" rx="1" />
    <rect x="3.5" y="14.5" width="6" height="6" rx="1" />
    <path d="M14.5 14.5h2v2h-2zM18.5 14.5h2v2h-2zM14.5 18.5h2v2h-2zM18.5 18.5h2v2h-2z" stroke="none" fill="currentColor" />
  </>),
  dashboard: ico(<>
    <rect x="3.5" y="3.5" width="7" height="9" rx="1" />
    <rect x="13.5" y="3.5" width="7" height="5" rx="1" />
    <rect x="3.5" y="15.5" width="7" height="5" rx="1" />
    <rect x="13.5" y="11.5" width="7" height="9" rx="1" />
  </>),
  zap: ico(<>
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="12" r="7" opacity=".4" />
    <circle cx="12" cy="12" r="11" opacity=".15" />
  </>, "0 0 24 24"),
  globe: ico(<>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.5 2.7 4 5.7 4 8.5s-1.5 5.8-4 8.5c-2.5-2.7-4-5.7-4-8.5s1.5-5.8 4-8.5Z" />
  </>),
};

// Patrulla logo — 'P' shaped shield with radar pulse
function PatrullaLogo({ size = 28, color = 'currentColor', mark = '#0EA5E9' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 3 5 6.5v8.7c0 6.2 4.6 11.5 11 13.3 6.4-1.8 11-7.1 11-13.3V6.5L16 3Z"
        stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 11h5.5a2.8 2.8 0 0 1 0 5.6H12V11Zm0 5.6v4.4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22.5" cy="9.5" r="2" fill={mark} />
    </svg>
  );
}

Object.assign(window, { Icons, PatrullaLogo });
