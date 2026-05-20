// Patrulla — Mobile flow part 1: Splash, Onboarding, Login, Home, Push, Empty/Loading

// =========================================================================
// SPLASH
// =========================================================================
function ScreenSplash({ go }) {
  React.useEffect(() => {
    const t = setTimeout(() => go('onboarding'), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: `linear-gradient(180deg, ${M.navy} 0%, ${M.navyDeep} 100%)`,
      color: '#fff', alignItems: 'center', justifyContent: 'center', position: 'relative',
    }}>
      {/* Pulse rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -60%)' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            position: 'absolute', left: '50%', top: '50%',
            width: 140 + i * 60, height: 140 + i * 60,
            marginLeft: -(70 + i * 30), marginTop: -(70 + i * 30),
            border: '1px solid rgba(14,165,233,0.3)',
            borderRadius: '50%',
            animation: `patrullaPulse 2.4s ${i * 0.4}s ease-out infinite`,
          }} />
        ))}
      </div>
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: 88, height: 88, borderRadius: 24,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <PatrullaLogo size={48} color="#fff" mark="#0EA5E9" />
        </div>
        <div style={{
          marginTop: 22, fontFamily: 'IBM Plex Sans, system-ui',
          fontSize: 28, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase',
        }}>Patrulla</div>
        <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.6 }}>
          Sistema de guardias
        </div>
      </div>
      <div style={{
        position: 'absolute', bottom: 48, fontSize: 11, color: 'rgba(255,255,255,0.4)',
        fontFamily: 'IBM Plex Mono, monospace', letterSpacing: 0.6,
      }}>
        v4.2.1 · Build 26-05-2026
      </div>
      <style>{`
        @keyframes patrullaPulse {
          0% { transform: scale(0.6); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// =========================================================================
// ONBOARDING (3 cards)
// =========================================================================
function ScreenOnboarding({ go }) {
  const [i, setI] = React.useState(0);
  const slides = [
    {
      kicker: '01 — Rondines',
      title: 'Tus rondines con GPS en vivo',
      body: 'Iniciá un rondín y marcá cada punto de control. El supervisor verá tu ruta y tiempos en tiempo real.',
      icon: <Icons.route size={56} strokeWidth={1.3} />,
    },
    {
      kicker: '02 — Visitantes',
      title: 'Registrá visitas en 20 segundos',
      body: 'Foto de identificación, datos básicos y firma digital. Todo queda guardado y sincronizado.',
      icon: <Icons.users size={56} strokeWidth={1.3} />,
    },
    {
      kicker: '03 — Emergencia',
      title: 'Botón S.O.S. siempre a mano',
      body: 'Mantené 3 segundos para enviar alerta con tu ubicación al supervisor de turno.',
      icon: <Icons.sos size={56} strokeWidth={1.3} />,
    },
  ];
  const s = slides[i];
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: M.bg }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 18px' }}>
        <button onClick={() => go('login')} style={{
          border: 'none', background: 'transparent', color: M.textMute,
          fontFamily: 'IBM Plex Sans, system-ui', fontSize: 14, fontWeight: 500, cursor: 'pointer',
        }}>Saltar</button>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 28px' }}>
        <div style={{
          width: 112, height: 112, borderRadius: 28,
          background: M.surface, border: `1px solid ${M.border}`,
          color: M.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 36,
          boxShadow: '0 1px 0 rgba(11,18,32,0.04), 0 12px 30px rgba(11,18,32,0.06)',
        }}>{s.icon}</div>
        <div style={{
          fontFamily: 'IBM Plex Mono, monospace', fontSize: 11.5,
          color: M.primary, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12,
        }}>{s.kicker}</div>
        <h1 style={{
          margin: 0, fontFamily: 'IBM Plex Sans, system-ui',
          fontSize: 30, fontWeight: 600, letterSpacing: -0.8, lineHeight: 1.15,
          color: M.text, textWrap: 'pretty',
        }}>{s.title}</h1>
        <p style={{
          marginTop: 14, fontFamily: 'IBM Plex Sans, system-ui',
          fontSize: 15.5, color: M.text2, lineHeight: 1.5, textWrap: 'pretty',
        }}>{s.body}</p>
      </div>
      <div style={{ padding: '0 18px 18px' }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 22 }}>
          {slides.map((_, k) => (
            <div key={k} style={{
              width: k === i ? 22 : 6, height: 6, borderRadius: 999,
              background: k === i ? M.primary : '#CBD0DB',
              transition: 'width .2s',
            }} />
          ))}
        </div>
        <MBtn variant="primary" onClick={() => {
          if (i < slides.length - 1) setI(i + 1);
          else go('login');
        }} iconRight={<Icons.arrowRight size={18} strokeWidth={2} />}>
          {i < slides.length - 1 ? 'Continuar' : 'Empezar'}
        </MBtn>
      </div>
    </div>
  );
}

// =========================================================================
// LOGIN
// =========================================================================
function ScreenLogin({ go }) {
  const [user, setUser] = React.useState('m.rodriguez');
  const [pass, setPass] = React.useState('••••••••');
  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const submit = () => {
    setLoading(true);
    setTimeout(() => go('home'), 900);
  };
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: M.bg }}>
      <div style={{ padding: '32px 24px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: M.navy, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <PatrullaLogo size={28} color="#fff" mark="#0EA5E9" />
        </div>
        <div>
          <div style={{ fontFamily: 'IBM Plex Sans', fontSize: 18, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase' }}>Patrulla</div>
          <div style={{ fontSize: 12, color: M.textMute, marginTop: 1 }}>Sistema de guardias</div>
        </div>
      </div>

      <div style={{ padding: '20px 24px 0' }}>
        <h1 style={{
          margin: 0, fontFamily: 'IBM Plex Sans', fontSize: 26, fontWeight: 600,
          letterSpacing: -0.5, color: M.text, lineHeight: 1.15,
        }}>Iniciá tu turno</h1>
        <p style={{ margin: '8px 0 0', fontSize: 14.5, color: M.text2, lineHeight: 1.4 }}>
          Ingresá con el usuario que te dio tu supervisor.
        </p>
      </div>

      <div style={{ padding: '28px 24px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <MField label="Usuario">
          <MInput
            value={user} onChange={setUser}
            placeholder="usuario"
            icon={<Icons.user size={20} />}
            mono
          />
        </MField>
        <MField label="Contraseña" hint="¿Olvidaste tu contraseña? Pedí ayuda al supervisor.">
          <MInput
            value={pass} onChange={setPass}
            type={show ? 'text' : 'password'}
            placeholder="contraseña"
            icon={<Icons.lock size={20} />}
            iconRight={
              <button onClick={() => setShow(s => !s)} style={{
                border: 'none', background: 'transparent', color: M.textMute, cursor: 'pointer',
                display: 'flex', alignItems: 'center', padding: 4,
              }}>
                <Icons.eye size={20} />
              </button>
            }
          />
        </MField>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <MBtn variant="primary" onClick={submit} disabled={loading}
          iconRight={loading ? <MSpinner size={18} /> : <Icons.arrowRight size={18} strokeWidth={2} />}>
          {loading ? 'Verificando...' : 'Entrar'}
        </MBtn>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: M.border }} />
          <span style={{ fontSize: 11, color: M.textMute, letterSpacing: 0.6, textTransform: 'uppercase' }}>o</span>
          <div style={{ flex: 1, height: 1, background: M.border }} />
        </div>
        <MBtn variant="outline" size="md" icon={<Icons.qr size={20} />}>
          Iniciar con código QR
        </MBtn>
        <div style={{ textAlign: 'center', fontSize: 11.5, color: M.textMute, fontFamily: 'IBM Plex Mono', letterSpacing: 0.4 }}>
          DISPOSITIVO PT-04482 · MARTÍN R.
        </div>
      </div>
    </div>
  );
}

function MSpinner({ size = 16, color = 'currentColor' }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `2px solid ${color === 'currentColor' ? 'rgba(255,255,255,0.3)' : color + '33'}`,
      borderTopColor: color,
      animation: 'patrullaSpin 0.8s linear infinite',
    }}>
      <style>{`@keyframes patrullaSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// =========================================================================
// HOME — Dashboard guardia
// =========================================================================
function ScreenHome({ go }) {
  const [elapsed, setElapsed] = React.useState(4 * 3600 + 12 * 60 + 33);
  React.useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = s => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };
  return (
    <MScreen>
      {/* Top */}
      <div style={{
        padding: '16px 18px 20px',
        background: M.bg,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 14,
              background: M.navy, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'IBM Plex Sans', fontWeight: 600, fontSize: 16,
            }}>MR</div>
            <div>
              <div style={{ fontSize: 12, color: M.textMute, letterSpacing: 0.3 }}>Buen día,</div>
              <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.2 }}>Martín Rodríguez</div>
            </div>
          </div>
          <button onClick={() => go('push')} style={{
            position: 'relative', width: 42, height: 42, borderRadius: 14,
            background: M.surface, border: `1px solid ${M.border}`, color: M.text,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <Icons.bell size={20} />
            <span style={{
              position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 999,
              background: M.danger, border: `2px solid ${M.surface}`,
            }} />
          </button>
        </div>

        {/* Active shift card */}
        <div style={{
          background: M.navy, color: '#fff', borderRadius: 18,
          padding: '16px 18px 18px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', right: -30, top: -30, width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 70%)',
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, position: 'relative' }}>
            <MPill tone="primary" dot style={{ background: 'rgba(14,165,233,0.18)', color: '#7DD3FC' }}>Turno activo</MPill>
            <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.55)', fontFamily: 'IBM Plex Mono', letterSpacing: 0.3 }}>
              06:00 → 14:00
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, position: 'relative' }}>
            <div style={{
              fontFamily: 'IBM Plex Mono, monospace', fontSize: 38, fontWeight: 500,
              letterSpacing: -1, fontVariantNumeric: 'tabular-nums',
            }}>{fmt(elapsed)}</div>
            <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.55)' }}>en curso</div>
          </div>
          <div style={{
            marginTop: 14, padding: '10px 12px', borderRadius: 10,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', gap: 10, position: 'relative',
          }}>
            <Icons.pin size={16} />
            <div style={{ flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>
              Torre Norte · Acceso peatonal
            </div>
            <span style={{
              fontSize: 11, color: '#A7F3D0', fontFamily: 'IBM Plex Mono',
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: '#10B981' }} />
              GPS
            </span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: '0 14px' }}>
        <MSectionTitle style={{ padding: '0 4px' }}>Acciones rápidas</MSectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <MBigAction
            icon={<Icons.route size={22} strokeWidth={1.8} />}
            label="Iniciar rondín"
            sub="Ruta T-7 · 8 puntos"
            onClick={() => go('rondin')}
          />
          <MBigAction
            icon={<Icons.clipboard size={22} strokeWidth={1.8} />}
            label="Nuevo formulario"
            sub="Visitante / Entrega"
            onClick={() => go('form')}
          />
          <MBigAction
            icon={<Icons.checkSquare size={22} strokeWidth={1.8} />}
            label="Cambio de turno"
            sub="Checklist · 14:00"
            onClick={() => go('checklist')}
            accent={M.navy}
          />
          <MBigAction
            icon={<Icons.chat size={22} strokeWidth={1.8} />}
            label="Chat supervisor"
            sub="L. Acosta · en línea"
            onClick={() => go('chat')}
          />
        </div>
      </div>

      {/* Today summary */}
      <div style={{ padding: '24px 18px 0' }}>
        <MSectionTitle style={{ padding: 0 }}>Hoy</MSectionTitle>
        <div style={{
          background: M.surface, border: `1px solid ${M.border}`, borderRadius: 14,
          padding: '4px 0',
        }}>
          {[
            { label: 'Visitantes registrados', value: '7', icon: <Icons.users size={18} /> },
            { label: 'Rondines completados', value: '2 de 4', icon: <Icons.route size={18} /> },
            { label: 'Incidencias reportadas', value: '0', icon: <Icons.alert size={18} /> },
          ].map((r, i) => (
            <div key={r.label} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 16px',
              borderTop: i ? `1px solid ${M.border}` : 'none',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: M.bgAlt, color: M.text2,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{r.icon}</div>
              <div style={{ flex: 1, fontSize: 14.5, color: M.text, fontWeight: 500 }}>{r.label}</div>
              <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 15, fontWeight: 600, color: M.text }}>{r.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SOS strip */}
      <div style={{ padding: '24px 18px 8px' }}>
        <button onClick={() => go('sos')} style={{
          width: '100%', height: 60, borderRadius: 16,
          background: M.danger, color: '#fff', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 18px', cursor: 'pointer',
          fontFamily: 'IBM Plex Sans', fontWeight: 600,
          boxShadow: '0 6px 24px rgba(220,38,38,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 999,
              background: 'rgba(255,255,255,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.sos size={20} strokeWidth={2} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 16, letterSpacing: 0.5 }}>S.O.S.</div>
              <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.85, letterSpacing: 0.2 }}>Mantené 3s para alertar</div>
            </div>
          </div>
          <Icons.chevronRight size={20} strokeWidth={2.2} />
        </button>
      </div>
    </MScreen>
  );
}

// =========================================================================
// PUSH notification (overlay screen)
// =========================================================================
function ScreenPush({ go }) {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: `linear-gradient(180deg, #0B1220 0%, #1A2540 100%)`,
      color: '#fff', position: 'relative', overflow: 'hidden',
    }}>
      {/* lock-screen time */}
      <div style={{ textAlign: 'center', marginTop: 36, marginBottom: 28 }}>
        <div style={{ fontFamily: 'IBM Plex Sans', fontSize: 14, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 }}>
          martes, 19 de mayo
        </div>
        <div style={{
          fontFamily: 'IBM Plex Sans', fontSize: 76, fontWeight: 300,
          letterSpacing: -3, lineHeight: 1, marginTop: 4,
        }}>07:42</div>
      </div>

      <div style={{ padding: '0 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* First notification */}
        <div style={{
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
          color: M.text, borderRadius: 16, padding: '12px 14px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              background: M.navy, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <PatrullaLogo size={14} color="#fff" mark="#0EA5E9" />
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: M.text, letterSpacing: 0.4, textTransform: 'uppercase' }}>Patrulla</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: M.textMute, fontFamily: 'IBM Plex Mono' }}>ahora</span>
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 2 }}>Turno comienza en 18 minutos</div>
          <div style={{ fontSize: 13, color: M.text2, lineHeight: 1.4 }}>Sitio: Torre Norte · Acceso peatonal. Tocá para ver checklist de inicio.</div>
        </div>

        {/* Grouped */}
        <div style={{
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
          color: M.text, borderRadius: 16, padding: '12px 14px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', left: 8, right: 8, bottom: -5, height: 8,
            background: 'rgba(255,255,255,0.7)', borderRadius: 14, zIndex: -1,
          }} />
          <div style={{
            position: 'absolute', left: 14, right: 14, bottom: -10, height: 8,
            background: 'rgba(255,255,255,0.5)', borderRadius: 14, zIndex: -2,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              background: '#FEE2E2', color: M.danger,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.alert size={13} strokeWidth={2} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: M.text, letterSpacing: 0.4, textTransform: 'uppercase' }}>Supervisor · 2 mensajes</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: M.textMute, fontFamily: 'IBM Plex Mono' }}>07:35</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>L. Acosta</div>
          <div style={{ fontSize: 13, color: M.text2, lineHeight: 1.35 }}>Revisá la cámara 3 del estacionamiento antes de iniciar...</div>
        </div>

        {/* Punto completado */}
        <div style={{
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
          color: M.text, borderRadius: 16, padding: '12px 14px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              background: '#D1FAE5', color: '#047857',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.check size={13} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: M.text, letterSpacing: 0.4, textTransform: 'uppercase' }}>Rondín T-7</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: M.textMute, fontFamily: 'IBM Plex Mono' }}>07:08</span>
          </div>
          <div style={{ fontSize: 13.5, color: M.text2, lineHeight: 1.4 }}>Punto de control 3/8 confirmado. Tiempo: 04:12.</div>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{
        padding: '0 18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <button style={{
          width: 48, height: 48, borderRadius: 999, border: 'none',
          background: 'rgba(255,255,255,0.12)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Icons.flash size={20} strokeWidth={1.8} />
        </button>
        <button onClick={() => go('home')} style={{
          fontSize: 13, color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.18)',
          background: 'transparent', padding: '10px 18px', borderRadius: 999, cursor: 'pointer',
          fontFamily: 'IBM Plex Sans', fontWeight: 500,
        }}>Tocá para desbloquear</button>
        <button style={{
          width: 48, height: 48, borderRadius: 999, border: 'none',
          background: 'rgba(255,255,255,0.12)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Icons.camera size={20} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  ScreenSplash, ScreenOnboarding, ScreenLogin, ScreenHome, ScreenPush, MSpinner,
});
