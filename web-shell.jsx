// Patrulla — Web shell (dark command center)
// Theme tokens, sidebar, topbar, panels, KPI, table, chart helpers
// Supports light/dark via `theme` prop (passed in via context)

const ThemeCtx = React.createContext('dark');
const I18nCtx = React.createContext('es');

const T = {
  dark: {
    bg0: '#070B14',     // page bg
    bg1: '#0B111F',     // panel
    bg2: '#111827',     // card / row
    bg3: '#1A2235',     // hover
    bg4: '#222C42',     // strong hover/selected
    border: '#1F2A40',
    borderStrong: '#2A3550',
    text: '#E5E9F2',
    text2: '#B4BED2',
    textMute: '#7C8AA3',
    textDim: '#4D5A75',
    primary: '#0EA5E9',
    primaryDim: 'rgba(14,165,233,0.14)',
    primaryDeep: '#0284C7',
    primarySoft: 'rgba(14,165,233,0.08)',
    success: '#22C55E',
    successDim: 'rgba(34,197,94,0.14)',
    warning: '#F59E0B',
    warningDim: 'rgba(245,158,11,0.14)',
    danger: '#EF4444',
    dangerDim: 'rgba(239,68,68,0.14)',
    accent: '#A78BFA',
    chip: '#161E2E',
  },
  light: {
    bg0: '#F5F6FA',
    bg1: '#FFFFFF',
    bg2: '#FFFFFF',
    bg3: '#F1F3F8',
    bg4: '#E6EAF2',
    border: '#E2E5EC',
    borderStrong: '#CBD0DB',
    text: '#0B1220',
    text2: '#3D475A',
    textMute: '#6B7488',
    textDim: '#94A0BA',
    primary: '#0284C7',
    primaryDim: 'rgba(2,132,199,0.10)',
    primaryDeep: '#0369A1',
    primarySoft: 'rgba(2,132,199,0.06)',
    success: '#059669',
    successDim: 'rgba(5,150,105,0.10)',
    warning: '#D97706',
    warningDim: 'rgba(217,119,6,0.10)',
    danger: '#DC2626',
    dangerDim: 'rgba(220,38,38,0.10)',
    accent: '#7C3AED',
    chip: '#F4F5F9',
  },
};

const useT = () => T[React.useContext(ThemeCtx)];

const COPY = {
  es: {
    dashboard: 'Dashboard', visitors: 'Visitantes', rounds: 'Rondines',
    forms: 'Formularios', sos: 'Alertas S.O.S.', staff: 'Personal',
    settings: 'Configuración', help: 'Ayuda', logout: 'Cerrar sesión',
    search: 'Buscar guardias, sitios, registros…',
    activeGuards: 'Guardias activos', visitorsToday: 'Visitantes del día',
    roundsDone: 'Rondines completados', sosPending: 'Alertas S.O.S. pendientes',
    liveMap: 'Mapa en tiempo real', activity: 'Actividad reciente',
    alerts: 'Alertas activas', filters: 'Filtros',
    export: 'Exportar', exportPdf: 'PDF', exportExcel: 'Excel',
    addNew: 'Nuevo', viewAll: 'Ver todos',
    today: 'Hoy', week: 'Semana', month: 'Mes',
    status: 'Estado', shift: 'Turno', site: 'Sitio',
    pending: 'Pendiente', attended: 'Atendida', active: 'Activo',
    inactive: 'Inactivo', onShift: 'En turno', offShift: 'Fuera de turno',
    realRoute: 'Ruta real', expectedRoute: 'Ruta esperada',
  },
  en: {
    dashboard: 'Dashboard', visitors: 'Visitors', rounds: 'Patrols',
    forms: 'Forms', sos: 'S.O.S. alerts', staff: 'Staff',
    settings: 'Settings', help: 'Help', logout: 'Sign out',
    search: 'Search guards, sites, records…',
    activeGuards: 'Active guards', visitorsToday: "Today's visitors",
    roundsDone: 'Completed patrols', sosPending: 'Pending S.O.S. alerts',
    liveMap: 'Live map', activity: 'Recent activity',
    alerts: 'Active alerts', filters: 'Filters',
    export: 'Export', exportPdf: 'PDF', exportExcel: 'Excel',
    addNew: 'New', viewAll: 'View all',
    today: 'Today', week: 'Week', month: 'Month',
    status: 'Status', shift: 'Shift', site: 'Site',
    pending: 'Pending', attended: 'Resolved', active: 'Active',
    inactive: 'Inactive', onShift: 'On shift', offShift: 'Off shift',
    realRoute: 'Actual route', expectedRoute: 'Expected route',
  },
};
const useTr = () => COPY[React.useContext(I18nCtx)];

// =========================================================================
// Sidebar
// =========================================================================
function Sidebar({ active, onNav }) {
  const t = useT();
  const tr = useTr();
  const items = [
    { id: 'dashboard', label: tr.dashboard, icon: <Icons.dashboard size={18} /> },
    { id: 'visitors', label: tr.visitors, icon: <Icons.users size={18} /> },
    { id: 'rounds', label: tr.rounds, icon: <Icons.route size={18} /> },
    { id: 'forms', label: tr.forms, icon: <Icons.clipboard size={18} /> },
    { id: 'sos', label: tr.sos, icon: <Icons.sos size={18} />, badge: 2, danger: true },
    { id: 'staff', label: tr.staff, icon: <Icons.user size={18} /> },
  ];

  return (
    <aside style={{
      width: 232, flexShrink: 0, background: t.bg1,
      borderRight: `1px solid ${t.border}`,
      display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh',
    }}>
      {/* Brand */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '18px 18px 22px', borderBottom: `1px solid ${t.border}`,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
          color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(14,165,233,0.3)',
        }}>
          <PatrullaLogo size={22} color="#fff" mark="#A7E3FD" />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.text, letterSpacing: 1.5, textTransform: 'uppercase' }}>Patrulla</div>
          <div style={{ fontSize: 10.5, color: t.textMute, marginTop: 1 }}>Centro de operaciones</div>
        </div>
      </div>

      {/* Sites switcher */}
      <button style={{
        margin: '14px 12px 0', padding: '10px 12px',
        background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 10,
        display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
        color: t.text, fontFamily: 'IBM Plex Sans',
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 7, background: t.primaryDim, color: t.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icons.building size={16} />
        </div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <div style={{ fontSize: 12.5, fontWeight: 600 }}>Torre Norte</div>
          <div style={{ fontSize: 10.5, color: t.textMute }}>4 sitios · 12 guardias</div>
        </div>
        <Icons.chevronDown size={14} />
      </button>

      {/* Nav */}
      <nav style={{ padding: '14px 8px', display: 'flex', flexDirection: 'column', gap: 1 }}>
        {items.map(it => {
          const isActive = active === it.id;
          return (
            <button key={it.id} onClick={() => onNav(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 8,
              background: isActive ? t.primaryDim : 'transparent',
              border: 'none', cursor: 'pointer',
              color: isActive ? t.primary : t.text2,
              fontFamily: 'IBM Plex Sans', fontSize: 13.5, fontWeight: isActive ? 600 : 500,
              textAlign: 'left',
            }}>
              <span style={{ display: 'flex', color: isActive ? t.primary : t.textMute }}>{it.icon}</span>
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.badge && (
                <span style={{
                  minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
                  background: it.danger ? t.danger : t.primary, color: '#fff',
                  fontSize: 10.5, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'IBM Plex Mono',
                }}>{it.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      {/* System status */}
      <div style={{
        margin: '0 12px 12px', padding: '12px 14px', borderRadius: 10,
        background: t.bg2, border: `1px solid ${t.border}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 10.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600 }}>Sistema</span>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 10.5, color: t.success, fontFamily: 'IBM Plex Mono',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: t.success }} />
            Operativo
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.text2 }}>
          <span>API · 124ms</span>
          <span style={{ fontFamily: 'IBM Plex Mono' }}>99.97%</span>
        </div>
      </div>

      {/* Profile */}
      <div style={{
        padding: '14px 18px', borderTop: `1px solid ${t.border}`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 999,
          background: t.bg3, color: t.text, fontWeight: 600, fontSize: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>LA</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: t.text }}>Lucía Acosta</div>
          <div style={{ fontSize: 10.5, color: t.textMute }}>Supervisora · zona norte</div>
        </div>
        <button style={{
          width: 28, height: 28, borderRadius: 8, border: 'none',
          background: 'transparent', color: t.textMute, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icons.settings size={16} />
        </button>
      </div>
    </aside>
  );
}

// =========================================================================
// TopBar
// =========================================================================
function TopBar({ title, subtitle, tools }) {
  const t = useT();
  const tr = useTr();
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 5,
      background: t.bg0, borderBottom: `1px solid ${t.border}`,
      padding: '18px 28px',
      display: 'flex', alignItems: 'center', gap: 20,
    }}>
      <div style={{ flex: '0 0 auto' }}>
        <h1 style={{
          margin: 0, fontFamily: 'IBM Plex Sans', fontSize: 22, fontWeight: 600,
          letterSpacing: -0.4, color: t.text,
        }}>{title}</h1>
        {subtitle && <div style={{ fontSize: 12.5, color: t.textMute, marginTop: 3 }}>{subtitle}</div>}
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 460, marginLeft: 18 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '0 14px', height: 38, borderRadius: 10,
          background: t.bg1, border: `1px solid ${t.border}`,
        }}>
          <Icons.search size={16} style={{ color: t.textMute }} />
          <input placeholder={tr.search}
            style={{
              flex: 1, border: 'none', outline: 'none', background: 'transparent',
              color: t.text, fontFamily: 'IBM Plex Sans', fontSize: 13.5,
            }}
          />
          <kbd style={{
            padding: '2px 6px', borderRadius: 5, background: t.bg3, border: `1px solid ${t.border}`,
            fontFamily: 'IBM Plex Mono', fontSize: 10, color: t.textMute,
          }}>⌘K</kbd>
        </div>
      </div>

      <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {tools}
        <button style={{
          position: 'relative', width: 38, height: 38, borderRadius: 10,
          background: t.bg1, border: `1px solid ${t.border}`, color: t.text2,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Icons.bell size={17} />
          <span style={{
            position: 'absolute', top: 7, right: 8, width: 7, height: 7, borderRadius: 999,
            background: t.danger, border: `2px solid ${t.bg1}`,
          }} />
        </button>
      </div>
    </header>
  );
}

// =========================================================================
// Panel (card container)
// =========================================================================
function Panel({ title, subtitle, action, children, padded = true, style }) {
  const t = useT();
  return (
    <section style={{
      background: t.bg1, border: `1px solid ${t.border}`, borderRadius: 14,
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      ...style,
    }}>
      {(title || action) && (
        <div style={{
          padding: '14px 18px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: `1px solid ${t.border}`,
        }}>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: t.text, letterSpacing: -0.1 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 11.5, color: t.textMute, marginTop: 2 }}>{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      <div style={{ padding: padded ? 18 : 0, flex: 1, overflow: 'auto' }}>{children}</div>
    </section>
  );
}

// =========================================================================
// KPI card
// =========================================================================
function Kpi({ label, value, sub, icon, tone = 'default', delta, mono = true }) {
  const t = useT();
  const tones = {
    default: { bg: t.bg3, color: t.text2 },
    primary: { bg: t.primaryDim, color: t.primary },
    success: { bg: t.successDim, color: t.success },
    warning: { bg: t.warningDim, color: t.warning },
    danger:  { bg: t.dangerDim,  color: t.danger },
  };
  const p = tones[tone];
  return (
    <div style={{
      background: t.bg1, border: `1px solid ${t.border}`, borderRadius: 14,
      padding: '16px 18px 18px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
          <div style={{
            fontFamily: mono ? 'IBM Plex Mono, monospace' : 'IBM Plex Sans',
            fontSize: 32, fontWeight: 600, letterSpacing: -0.8, color: t.text, marginTop: 8, lineHeight: 1,
          }}>{value}</div>
          {sub && <div style={{ fontSize: 12, color: t.textMute, marginTop: 8 }}>{sub}</div>}
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: p.bg, color: p.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{icon}</div>
      </div>
      {delta && (
        <div style={{
          marginTop: 12, fontSize: 11.5, color: delta.tone === 'down' ? t.danger : delta.tone === 'up' ? t.success : t.text2,
          fontFamily: 'IBM Plex Mono', display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span>{delta.tone === 'up' ? '↑' : delta.tone === 'down' ? '↓' : '·'} {delta.value}</span>
          <span style={{ color: t.textMute }}>{delta.note}</span>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// Pill / Tag
// =========================================================================
function Tag({ children, tone = 'default', dot, mono, style }) {
  const t = useT();
  const tones = {
    default: { bg: t.bg3, color: t.text2 },
    primary: { bg: t.primaryDim, color: t.primary },
    success: { bg: t.successDim, color: t.success },
    warning: { bg: t.warningDim, color: t.warning },
    danger:  { bg: t.dangerDim,  color: t.danger },
    accent:  { bg: 'rgba(167,139,250,0.14)', color: t.accent },
    outline: { bg: 'transparent', color: t.text2, border: `1px solid ${t.border}` },
  };
  const p = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '3px 8px', borderRadius: 999, height: 22, boxSizing: 'border-box',
      background: p.bg, color: p.color, border: p.border || 'none',
      fontFamily: mono ? 'IBM Plex Mono, monospace' : 'IBM Plex Sans, system-ui',
      fontSize: 11, fontWeight: 600, letterSpacing: mono ? 0.2 : 0.1,
      ...style,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: 'currentColor' }} />}
      {children}
    </span>
  );
}

// =========================================================================
// Web button
// =========================================================================
function WBtn({ children, variant = 'ghost', icon, iconRight, size = 'md', onClick, danger, style, full }) {
  const t = useT();
  const palettes = {
    primary: { bg: t.primary, color: '#fff', border: 'transparent', hover: t.primaryDeep },
    ghost:   { bg: 'transparent', color: t.text2, border: t.border, hover: t.bg3 },
    solid:   { bg: t.bg2, color: t.text, border: t.border, hover: t.bg3 },
    danger:  { bg: t.danger, color: '#fff', border: 'transparent' },
  };
  const p = danger ? palettes.danger : palettes[variant];
  const h = size === 'sm' ? 30 : size === 'md' ? 36 : 42;
  return (
    <button onClick={onClick} style={{
      height: h, padding: `0 ${size === 'sm' ? 12 : 14}px`,
      background: p.bg, color: p.color,
      border: `1px solid ${p.border === 'transparent' ? p.bg : p.border}`,
      borderRadius: 9,
      fontFamily: 'IBM Plex Sans', fontWeight: 500, fontSize: size === 'sm' ? 12.5 : 13.5,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
      cursor: 'pointer', width: full ? '100%' : 'auto',
      ...style,
    }}>
      {icon}{children}{iconRight}
    </button>
  );
}

// =========================================================================
// Avatar
// =========================================================================
function Avatar({ name, size = 28, color, status }) {
  const t = useT();
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  const colors = ['#0EA5E9', '#A78BFA', '#22C55E', '#F59E0B', '#EF4444', '#EC4899', '#14B8A6'];
  const c = color || colors[name.charCodeAt(0) % colors.length];
  return (
    <div style={{ position: 'relative', display: 'inline-block', flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: 999,
        background: c + '22', color: c,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'IBM Plex Sans', fontWeight: 600, fontSize: size * 0.4,
        border: `1px solid ${c}33`,
      }}>{initials}</div>
      {status && (
        <span style={{
          position: 'absolute', bottom: 0, right: 0,
          width: Math.max(8, size * 0.28), height: Math.max(8, size * 0.28),
          borderRadius: 999,
          background: status === 'on' ? t.success : status === 'sos' ? t.danger : t.textDim,
          border: `2px solid ${t.bg1}`,
        }} />
      )}
    </div>
  );
}

// Section title (small caps)
function WSectionTitle({ children, action, style }) {
  const t = useT();
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
      marginBottom: 10, ...style,
    }}>
      <h3 style={{
        margin: 0, fontSize: 11, fontWeight: 700,
        color: t.textMute, letterSpacing: 0.7, textTransform: 'uppercase',
      }}>{children}</h3>
      {action}
    </div>
  );
}

// Tabs (segmented)
function Tabs({ items, value, onChange }) {
  const t = useT();
  return (
    <div style={{
      display: 'inline-flex', padding: 3, gap: 2, borderRadius: 9,
      background: t.bg2, border: `1px solid ${t.border}`,
    }}>
      {items.map(it => {
        const active = value === it.id;
        return (
          <button key={it.id} onClick={() => onChange(it.id)} style={{
            padding: '6px 12px', borderRadius: 6, border: 'none',
            background: active ? t.bg4 : 'transparent',
            color: active ? t.text : t.textMute,
            fontFamily: 'IBM Plex Sans', fontSize: 12.5, fontWeight: 500,
            cursor: 'pointer',
          }}>{it.label}</button>
        );
      })}
    </div>
  );
}

Object.assign(window, {
  ThemeCtx, I18nCtx, T, useT, useTr, COPY,
  Sidebar, TopBar, Panel, Kpi, Tag, WBtn, Avatar, WSectionTitle, Tabs,
});
