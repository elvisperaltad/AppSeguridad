// Patrulla — Mobile prototype app shell + router

const SCREENS = [
  { id: 'splash',      label: 'Splash',              group: 'Inicio' },
  { id: 'onboarding',  label: 'Onboarding',          group: 'Inicio' },
  { id: 'login',       label: 'Login',               group: 'Inicio' },
  { id: 'push',        label: 'Notificación push',   group: 'Inicio' },
  { id: 'home',        label: 'Home · Dashboard',    group: 'Operación' },
  { id: 'form',        label: 'Registro de visitante', group: 'Operación' },
  { id: 'rondin',      label: 'Rondín activo',       group: 'Operación' },
  { id: 'checklist',   label: 'Checklist · cambio de turno', group: 'Operación' },
  { id: 'sos',         label: 'S.O.S. · confirmar',  group: 'Emergencia' },
  { id: 'sos-sent',    label: 'S.O.S. · alerta enviada', group: 'Emergencia' },
];

function PhoneFrame({ children, dark = false, bgFill = false, screenId }) {
  // bgFill = let screen draw its own background under status bar (splash/sos/push)
  return (
    <div data-screen-label={screenId} style={{
      width: 380, height: 780, borderRadius: 44,
      background: '#0A0E18', padding: 11,
      boxShadow: '0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 80px rgba(11,18,32,0.18), 0 6px 24px rgba(11,18,32,0.1)',
      position: 'relative', flexShrink: 0,
    }}>
      {/* Side buttons */}
      <div style={{ position: 'absolute', left: -2, top: 130, width: 3, height: 36, borderRadius: 2, background: '#0A0E18' }} />
      <div style={{ position: 'absolute', left: -2, top: 190, width: 3, height: 56, borderRadius: 2, background: '#0A0E18' }} />
      <div style={{ position: 'absolute', left: -2, top: 260, width: 3, height: 56, borderRadius: 2, background: '#0A0E18' }} />
      <div style={{ position: 'absolute', right: -2, top: 200, width: 3, height: 80, borderRadius: 2, background: '#0A0E18' }} />

      <div style={{
        width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden',
        background: bgFill ? 'transparent' : (dark ? M.navyDeep : M.bg),
        display: 'flex', flexDirection: 'column', position: 'relative',
      }}>
        <MStatusBar dark={dark} transparent={bgFill} />
        {children}
        <MNav dark={dark} />
      </div>
    </div>
  );
}

function MobileApp() {
  const [screen, setScreen] = React.useState('home');
  const [history, setHistory] = React.useState(['home']);

  const go = (id) => {
    setScreen(id);
    setHistory(h => [...h, id]);
  };

  // Map sos to first screen, then chain
  const screenGo = (next) => {
    if (next === 'sos') go('sos');
    else if (next === 'sos-sent') go('sos-sent');
    else go(next);
  };

  const darkScreens = ['splash', 'push', 'sos', 'sos-sent'];
  const isDark = darkScreens.includes(screen);

  const renderScreen = () => {
    switch (screen) {
      case 'splash':     return <ScreenSplash go={screenGo} />;
      case 'onboarding': return <ScreenOnboarding go={screenGo} />;
      case 'login':      return <ScreenLogin go={screenGo} />;
      case 'push':       return <ScreenPush go={screenGo} />;
      case 'home':       return <ScreenHome go={screenGo} />;
      case 'form':       return <ScreenForm go={screenGo} />;
      case 'rondin':     return <ScreenRondin go={screenGo} />;
      case 'sos':        return <ScreenSOSConfirm go={screenGo} />;
      case 'sos-sent':   return <ScreenSOSSent go={screenGo} />;
      case 'checklist':  return <ScreenChecklist go={screenGo} />;
      default:           return <ScreenHome go={screenGo} />;
    }
  };

  const grouped = SCREENS.reduce((acc, s) => {
    acc[s.group] = acc[s.group] || [];
    acc[s.group].push(s);
    return acc;
  }, {});

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(180deg, #F5F6FA 0%, #EDEFF5 100%)',
      fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
    }}>
      {/* Left rail */}
      <aside style={{
        width: 280, flexShrink: 0,
        background: M.surface, borderRight: `1px solid ${M.border}`,
        padding: '20px 18px 24px', overflowY: 'auto',
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: M.navy, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <PatrullaLogo size={22} color="#fff" mark="#0EA5E9" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>Patrulla</div>
            <div style={{ fontSize: 10.5, color: M.textMute, letterSpacing: 0.4 }}>App móvil · Android · 412px</div>
          </div>
        </div>
        <div style={{
          padding: '10px 12px', borderRadius: 10,
          background: M.bgAlt, border: `1px solid ${M.border}`,
          fontSize: 11.5, color: M.text2, lineHeight: 1.45, marginBottom: 16,
        }}>
          <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, color: M.primaryDark, letterSpacing: 0.4, textTransform: 'uppercase' }}>Prototipo interactivo</span>
          <div style={{ marginTop: 4 }}>Tocá las pantallas directamente o usá el rail para saltar entre flujos.</div>
        </div>

        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} style={{ marginTop: 8 }}>
            <div style={{
              fontSize: 10.5, fontWeight: 600, letterSpacing: 0.7, textTransform: 'uppercase',
              color: M.textMute, padding: '6px 8px', marginBottom: 2,
            }}>{group}</div>
            {items.map(s => {
              const active = screen === s.id;
              return (
                <button key={s.id} onClick={() => go(s.id)} style={{
                  width: '100%', textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 10px', borderRadius: 9,
                  background: active ? M.navy : 'transparent',
                  color: active ? '#fff' : M.text,
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'IBM Plex Sans', fontSize: 13.5, fontWeight: active ? 600 : 500,
                  marginBottom: 1,
                }}>
                  <span style={{
                    width: 6, height: 6, borderRadius: 999,
                    background: active ? M.primary : '#CBD0DB',
                  }} />
                  <span style={{ flex: 1 }}>{s.label}</span>
                  {active && <Icons.chevronRight size={14} strokeWidth={2.2} />}
                </button>
              );
            })}
          </div>
        ))}

        <div style={{ flex: 1 }} />
        <a href="Patrulla Web.html" style={{
          marginTop: 14, padding: '12px 12px', borderRadius: 10,
          background: M.bgAlt, border: `1px solid ${M.border}`,
          textDecoration: 'none', color: M.text,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: M.navy, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icons.dashboard size={16} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>Plataforma web</div>
            <div style={{ fontSize: 10.5, color: M.textMute }}>Dashboard supervisores</div>
          </div>
          <Icons.arrowRight size={14} strokeWidth={2.2} />
        </a>
      </aside>

      {/* Stage */}
      <main style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px 32px', position: 'relative', overflow: 'auto',
      }}>
        {/* Background grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle, #C8CEDB 1px, transparent 1px)`,
          backgroundSize: '24px 24px', opacity: 0.4,
        }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          {/* Screen meta */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MPill tone="dark" style={{ background: M.navy, color: '#fff' }}>
              <span style={{ fontFamily: 'IBM Plex Mono', letterSpacing: 0.4 }}>
                {String(SCREENS.findIndex(s => s.id === screen) + 1).padStart(2, '0')}
              </span>
              <span>{SCREENS.find(s => s.id === screen)?.label}</span>
            </MPill>
            <span style={{ fontSize: 12, color: M.textMute, fontFamily: 'IBM Plex Mono' }}>
              412 × 892 px · Android
            </span>
          </div>

          <PhoneFrame dark={isDark} bgFill={isDark} screenId={screen}>
            {renderScreen()}
          </PhoneFrame>

          {/* Hint */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', borderRadius: 999,
            background: 'rgba(11,18,32,0.04)', color: M.textMute,
            fontSize: 12,
          }}>
            <Icons.zap size={14} />
            <span>Los botones de la pantalla son interactivos — probá iniciar un rondín o el S.O.S.</span>
          </div>
        </div>
      </main>
    </div>
  );
}

window.MobileApp = MobileApp;
