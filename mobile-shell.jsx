// Patrulla — Mobile shell helpers
// Custom status bar, header, primary button, screen container

const M = {
  bg: '#F3F4F8',
  bgAlt: '#EDEFF5',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F8FB',
  text: '#0B1220',
  text2: '#3D475A',
  textMute: '#6B7488',
  border: '#E2E5EC',
  borderStrong: '#CBD0DB',
  primary: '#0EA5E9',
  primaryDark: '#0284C7',
  primarySoft: '#E0F2FE',
  navy: '#0F1B33',
  navyDeep: '#0A1326',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#DC2626',
  dangerDeep: '#7F1D1D',
};

// Patrulla mobile status bar (light bg, dark icons)
function MStatusBar({ dark = false, transparent = false, time = '07:42' }) {
  const c = dark ? '#fff' : '#0B1220';
  return (
    <div style={{
      height: 34, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 18px 0 22px',
      position: 'relative',
      fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
      background: transparent ? 'transparent' : 'inherit',
      color: c, flexShrink: 0,
    }}>
      <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: 0.1 }}>{time}</span>
      <div style={{
        position: 'absolute', left: '50%', top: 7, transform: 'translateX(-50%)',
        width: 20, height: 20, borderRadius: 100, background: '#0A1020',
      }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <Icons.signal size={14} strokeWidth={2} />
        <Icons.wifi size={14} strokeWidth={1.8} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Icons.battery size={22} strokeWidth={1.4} />
          <div style={{
            position: 'absolute', left: 4, top: 9, width: 11, height: 4, background: c, borderRadius: 1,
          }} />
        </div>
      </div>
    </div>
  );
}

function MNav({ dark = false }) {
  return (
    <div style={{
      height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      background: 'inherit',
    }}>
      <div style={{
        width: 104, height: 4, borderRadius: 2,
        background: dark ? '#fff' : '#0B1220', opacity: 0.55,
      }} />
    </div>
  );
}

// Top header (back button + title + optional right action)
function MHeader({ title, subtitle, onBack, right, dark = false, transparent = false, sticky = false }) {
  const c = dark ? '#fff' : M.text;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px 14px',
      background: transparent ? 'transparent' : (dark ? 'transparent' : M.bg),
      color: c, flexShrink: 0,
      position: sticky ? 'sticky' : 'static',
      top: 0, zIndex: 10,
    }}>
      {onBack ? (
        <button onClick={onBack} style={{
          width: 40, height: 40, borderRadius: 999, border: 'none',
          background: dark ? 'rgba(255,255,255,0.1)' : 'rgba(11,18,32,0.05)',
          color: c, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', flexShrink: 0,
        }}>
          <Icons.arrowLeft size={20} strokeWidth={1.8} />
        </button>
      ) : <div style={{ width: 6 }} />}
      <div style={{ flex: 1, minWidth: 0, paddingLeft: onBack ? 0 : 6 }}>
        <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.2, lineHeight: 1.15 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: dark ? 'rgba(255,255,255,0.6)' : M.textMute, marginTop: 2 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

// Primary action button (56px tall for gloved hands)
function MBtn({ children, onClick, variant = 'primary', size = 'lg', icon, iconRight, full = true, danger, disabled, style }) {
  const h = size === 'lg' ? 56 : size === 'md' ? 48 : 40;
  const palettes = {
    primary: { bg: M.primary, color: '#fff', border: 'transparent', hover: M.primaryDark },
    dark: { bg: M.navy, color: '#fff', border: 'transparent', hover: M.navyDeep },
    danger: { bg: M.danger, color: '#fff', border: 'transparent' },
    outline: { bg: 'transparent', color: M.text, border: M.borderStrong },
    ghost: { bg: 'rgba(11,18,32,0.04)', color: M.text, border: 'transparent' },
    soft: { bg: M.primarySoft, color: M.primaryDark, border: 'transparent' },
  };
  const p = danger ? palettes.danger : palettes[variant];
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{
        height: h, minHeight: h, width: full ? '100%' : 'auto',
        padding: '0 22px', borderRadius: 14,
        background: p.bg, color: p.color,
        border: `1.5px solid ${p.border === 'transparent' ? p.bg : p.border}`,
        fontFamily: 'IBM Plex Sans, system-ui',
        fontSize: size === 'lg' ? 17 : 15, fontWeight: 600, letterSpacing: -0.1,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        boxShadow: variant === 'primary' ? '0 1px 0 rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.18)'
          : variant === 'dark' ? '0 1px 0 rgba(0,0,0,0.2)' : 'none',
        transition: 'transform .08s ease',
        ...style,
      }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.985)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {icon}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}

// Big action card (for home dashboard - 56px+ tap target)
function MBigAction({ icon, label, sub, onClick, accent, danger, dark }) {
  const accentColor = danger ? M.danger : accent || M.primary;
  return (
    <button onClick={onClick} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
      justifyContent: 'space-between', gap: 14,
      padding: '16px 16px 18px', minHeight: 132,
      borderRadius: 18, border: `1px solid ${danger ? '#FECACA' : M.border}`,
      background: danger ? '#FFF1F2' : M.surface,
      color: M.text, fontFamily: 'IBM Plex Sans, system-ui',
      cursor: 'pointer', textAlign: 'left',
      boxShadow: danger ? '0 2px 0 rgba(220,38,38,0.08)' : '0 1px 0 rgba(11,18,32,0.04), 0 1px 3px rgba(11,18,32,0.04)',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: danger ? '#FECACA' : (accent === M.navy ? '#E7EAF2' : M.primarySoft),
        color: accentColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{ width: '100%' }}>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.1 }}>{label}</div>
        {sub && <div style={{ fontSize: 12.5, color: M.textMute, marginTop: 3, lineHeight: 1.3 }}>{sub}</div>}
      </div>
    </button>
  );
}

// Field (label + input or stacked control)
function MField({ label, hint, error, children, optional }) {
  return (
    <label style={{ display: 'block', fontFamily: 'IBM Plex Sans, system-ui' }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: M.text2, letterSpacing: 0.1, textTransform: 'uppercase' }}>{label}</span>
        {optional && <span style={{ fontSize: 11, color: M.textMute }}>Opcional</span>}
      </div>
      {children}
      {hint && !error && <div style={{ fontSize: 12, color: M.textMute, marginTop: 6 }}>{hint}</div>}
      {error && <div style={{ fontSize: 12, color: M.danger, marginTop: 6 }}>{error}</div>}
    </label>
  );
}

function MInput({ value, onChange, placeholder, type = 'text', icon, iconRight, autoFocus, mono, readOnly }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      height: 52, padding: '0 14px',
      borderRadius: 12, border: `1.5px solid ${M.border}`,
      background: M.surface,
    }}>
      {icon && <div style={{ color: M.textMute }}>{icon}</div>}
      <input
        value={value} onChange={onChange ? e => onChange(e.target.value) : undefined}
        placeholder={placeholder} type={type}
        autoFocus={autoFocus} readOnly={readOnly}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontFamily: mono ? 'IBM Plex Mono, monospace' : 'IBM Plex Sans, system-ui',
          fontSize: 16, color: M.text, fontWeight: 500,
        }}
      />
      {iconRight}
    </div>
  );
}

// Status pill (e.g. "Turno activo · 04:12:33")
function MPill({ children, tone = 'default', dot, mono, style }) {
  const tones = {
    default: { bg: '#E7EAF2', color: M.text },
    primary: { bg: M.primarySoft, color: M.primaryDark },
    success: { bg: '#D1FAE5', color: '#047857' },
    warning: { bg: '#FEF3C7', color: '#92400E' },
    danger: { bg: '#FEE2E2', color: '#991B1B' },
    dark: { bg: '#0B1220', color: '#fff' },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 10px', borderRadius: 999,
      background: t.bg, color: t.color,
      fontFamily: mono ? 'IBM Plex Mono, monospace' : 'IBM Plex Sans, system-ui',
      fontSize: 12, fontWeight: 600, letterSpacing: mono ? 0 : 0.1,
      ...style,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: 'currentColor' }} />}
      {children}
    </span>
  );
}

// Faux placeholder image with diagonal stripes
function MPlaceholder({ label, height = 120, rounded = 12, tone = 'light' }) {
  const bg = tone === 'dark' ? '#1F2A40' : '#E7EAF2';
  const stripe = tone === 'dark' ? '#283555' : '#D9DEEA';
  const text = tone === 'dark' ? '#A6B0C8' : M.textMute;
  return (
    <div style={{
      height, borderRadius: rounded, position: 'relative', overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${bg}, ${bg} 6px, ${stripe} 6px, ${stripe} 7px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{
        padding: '4px 10px', background: bg, color: text, borderRadius: 6,
        fontFamily: 'IBM Plex Mono, monospace', fontSize: 11, letterSpacing: 0.2,
      }}>{label}</span>
    </div>
  );
}

// Snackbar / toast
function MSnack({ children, tone = 'dark', icon }) {
  const bg = tone === 'dark' ? '#0B1220' : tone === 'success' ? '#047857' : M.danger;
  return (
    <div style={{
      margin: '0 16px', padding: '12px 14px', borderRadius: 12,
      background: bg, color: '#fff',
      display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'IBM Plex Sans, system-ui', fontSize: 14, fontWeight: 500,
      boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
    }}>
      {icon}
      <span style={{ flex: 1 }}>{children}</span>
    </div>
  );
}

// Screen container (handles bg + scroll + safe areas)
function MScreen({ children, bg, dark = false, scrollRef, noPad }) {
  return (
    <div ref={scrollRef} style={{
      flex: 1, overflowY: 'auto', overflowX: 'hidden',
      background: bg || (dark ? M.navyDeep : M.bg),
      color: dark ? '#fff' : M.text,
      paddingBottom: noPad ? 0 : 24,
    }}>{children}</div>
  );
}

// Section heading
function MSectionTitle({ children, action, style }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
      padding: '0 18px', marginBottom: 10,
      ...style,
    }}>
      <h3 style={{
        margin: 0, fontSize: 12.5, fontWeight: 600,
        color: M.textMute, letterSpacing: 0.6, textTransform: 'uppercase',
      }}>{children}</h3>
      {action}
    </div>
  );
}

Object.assign(window, {
  M, MStatusBar, MNav, MHeader, MBtn, MBigAction, MField, MInput, MPill,
  MPlaceholder, MSnack, MScreen, MSectionTitle,
});
