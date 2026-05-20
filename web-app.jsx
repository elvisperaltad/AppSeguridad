// Patrulla — Web app shell + router + tweaks integration

const PATRULLA_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "lang": "es"
}/*EDITMODE-END*/;

function WebApp() {
  const [tweaks, setTweak] = useTweaks(PATRULLA_DEFAULTS);
  const [route, setRoute] = React.useState('dashboard');

  const tr = COPY[tweaks.lang] || COPY.es;
  const theme = tweaks.theme === 'light' ? 'light' : 'dark';

  React.useEffect(() => {
    document.body.style.background = T[theme].bg0;
    document.body.style.color = T[theme].text;
  }, [theme]);

  const routes = {
    dashboard: {
      title: tr.dashboard,
      subtitle: '07:48 · Lunes 19 de mayo · Operativo desde las 04:00',
      el: <WebDashboard />,
    },
    visitors: {
      title: tr.visitors,
      subtitle: 'Registro de entradas y salidas · todos los sitios',
      el: <WebVisitors />,
    },
    rounds: {
      title: tr.rounds,
      subtitle: 'Rutas, tiempos por punto y desvíos vs. ruta esperada',
      el: <WebRounds />,
    },
    forms: {
      title: tr.forms,
      subtitle: 'Plantillas personalizadas asignadas al personal',
      el: <WebForms />,
    },
    sos: {
      title: tr.sos,
      subtitle: 'Alertas activas, asignación y resolución',
      el: <WebSOS />,
    },
    staff: {
      title: tr.staff,
      subtitle: 'Guardias, supervisores, turnos y disponibilidad',
      el: <WebStaff />,
    },
  };
  const r = routes[route];

  return (
    <ThemeCtx.Provider value={theme}>
      <I18nCtx.Provider value={tweaks.lang || 'es'}>
        <div style={{
          minHeight: '100vh', display: 'flex',
          background: T[theme].bg0, color: T[theme].text,
          fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
          fontFeatureSettings: '"ss01" on, "cv11" on',
        }}>
          <Sidebar active={route} onNav={setRoute} />
          <main style={{ flex: 1, minWidth: 0 }}>
            <TopBar title={r.title} subtitle={r.subtitle}
              tools={
                <div style={{ display: 'flex', gap: 6 }}>
                  <WBtn size="sm" variant="solid" iconRight={<Icons.chevronDown size={13} />}>
                    <Icons.calendar size={13} />{' '}Hoy · 19 mayo
                  </WBtn>
                  <WBtn size="sm" variant="solid" icon={<Icons.download size={13} />}>Exportar</WBtn>
                </div>
              }
            />
            {r.el}
          </main>

          <TweaksPanel title="Tweaks · Patrulla Web">
            <TweakSection label="Apariencia">
              <TweakRadio
                label="Tema"
                value={tweaks.theme}
                onChange={v => setTweak('theme', v)}
                options={[
                  { value: 'dark', label: 'Oscuro' },
                  { value: 'light', label: 'Claro' },
                ]}
              />
            </TweakSection>
            <TweakSection label="Idioma">
              <TweakRadio
                label="Interfaz"
                value={tweaks.lang}
                onChange={v => setTweak('lang', v)}
                options={[
                  { value: 'es', label: 'Español' },
                  { value: 'en', label: 'English' },
                ]}
              />
            </TweakSection>
          </TweaksPanel>
        </div>
      </I18nCtx.Provider>
    </ThemeCtx.Provider>
  );
}

window.WebApp = WebApp;
