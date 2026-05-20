// Patrulla — Mobile flow part 2: Form, Rondín, S.O.S. (3), Checklist

// =========================================================================
// FORM — Registro de visitante
// =========================================================================
function ScreenForm({ go }) {
  const [name, setName] = React.useState('Carolina Méndez');
  const [company, setCompany] = React.useState('Logística Andes');
  const [plate, setPlate] = React.useState('AC 482 LV');
  const [hasPhoto, setHasPhoto] = React.useState(true);
  const [hasSig, setHasSig] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const time = '07:48';

  return (
    <MScreen>
      <MHeader title="Nuevo visitante" subtitle="Formulario · Acceso peatonal" onBack={() => go('home')} />

      {/* Time auto */}
      <div style={{ padding: '0 18px 16px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px', borderRadius: 12,
          background: M.primarySoft, border: `1px solid #BAE6FD`,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 999,
            background: '#fff', color: M.primaryDark,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icons.clock size={18} strokeWidth={2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, color: M.primaryDark, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase' }}>Hora de entrada</div>
            <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 17, fontWeight: 600, color: M.text, marginTop: 1, letterSpacing: 0.2 }}>
              {time} · 19/05/2026
            </div>
          </div>
          <span style={{ fontSize: 11, fontFamily: 'IBM Plex Mono', color: M.primaryDark, letterSpacing: 0.3 }}>AUTO</span>
        </div>
      </div>

      <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <MField label="Nombre completo">
          <MInput value={name} onChange={setName} icon={<Icons.user size={20} />} />
        </MField>
        <MField label="Empresa / Organismo" optional>
          <MInput value={company} onChange={setCompany} icon={<Icons.building size={20} />} />
        </MField>
        <MField label="Patente del vehículo" optional hint="Sin vehículo · dejar vacío">
          <MInput value={plate} onChange={setPlate} icon={<Icons.car size={20} />} mono />
        </MField>

        {/* Photo ID */}
        <MField label="Foto de identificación">
          {hasPhoto ? (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 12,
              background: M.surface, border: `1.5px solid ${M.border}`,
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: 10, overflow: 'hidden', position: 'relative',
                background: `repeating-linear-gradient(45deg, #E7EAF2, #E7EAF2 4px, #D9DEEA 4px, #D9DEEA 5px)`,
                flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  position: 'absolute', inset: 6,
                  border: '1.5px dashed #94A0BA', borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, color: '#5B6478', letterSpacing: 0.3 }}>DNI</span>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: M.text }}>DNI_38492101.jpg</div>
                <div style={{ fontSize: 12, color: M.textMute, marginTop: 2 }}>1.4 MB · capturado 07:47</div>
              </div>
              <button onClick={() => setHasPhoto(false)} style={{
                border: 'none', background: 'transparent', color: M.textMute, cursor: 'pointer', padding: 6,
              }}>
                <Icons.trash size={18} />
              </button>
            </div>
          ) : (
            <button onClick={() => setHasPhoto(true)} style={{
              width: '100%', height: 88, borderRadius: 12,
              background: M.surfaceAlt, border: `1.5px dashed ${M.borderStrong}`,
              color: M.text2, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              fontFamily: 'IBM Plex Sans', fontWeight: 500, fontSize: 14.5,
            }}>
              <Icons.camera size={22} />
              <span>Capturar identificación</span>
            </button>
          )}
        </MField>

        {/* Firma */}
        <MField label="Firma digital del visitante">
          <button onClick={() => setHasSig(s => !s)} style={{
            width: '100%', height: 120, borderRadius: 12,
            background: hasSig ? M.surface : M.surfaceAlt,
            border: `1.5px ${hasSig ? 'solid' : 'dashed'} ${hasSig ? M.border : M.borderStrong}`,
            color: M.text2, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'IBM Plex Sans', fontSize: 14, position: 'relative', overflow: 'hidden',
          }}>
            {hasSig ? (
              <svg width="200" height="60" viewBox="0 0 200 60" fill="none">
                <path d="M10 38 C 22 12, 30 18, 38 30 C 48 48, 55 30, 65 22 C 78 14, 86 36, 100 32 C 118 26, 122 14, 138 18 C 148 22, 152 38, 168 30 C 178 24, 184 28, 190 20"
                  stroke={M.text} strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icons.signature size={22} />
                <span style={{ fontWeight: 500 }}>Tocá para firmar</span>
              </div>
            )}
          </button>
          {hasSig && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 12, color: M.success, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icons.check size={14} strokeWidth={2.5} />Firmado
              </span>
              <button onClick={() => setHasSig(false)} style={{
                border: 'none', background: 'transparent', color: M.textMute,
                fontSize: 12, cursor: 'pointer', fontFamily: 'IBM Plex Sans',
              }}>Limpiar</button>
            </div>
          )}
        </MField>
      </div>

      {submitted && (
        <div style={{ padding: '16px 0' }}>
          <MSnack tone="success" icon={<Icons.check size={18} strokeWidth={2.5} />}>
            Visitante registrado. ID #VIS-3829
          </MSnack>
        </div>
      )}

      <div style={{ padding: '24px 18px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <MBtn variant="primary"
          icon={<Icons.send size={18} />}
          onClick={() => {
            setSubmitted(true);
            setTimeout(() => go('home'), 1400);
          }}
          disabled={!name || !hasPhoto || !hasSig || submitted}
        >
          {submitted ? 'Enviado' : 'Enviar registro'}
        </MBtn>
        <MBtn variant="ghost" size="md" onClick={() => go('home')}>Cancelar</MBtn>
      </div>
    </MScreen>
  );
}

// =========================================================================
// RONDÍN ACTIVO
// =========================================================================
function ScreenRondin({ go }) {
  const [points, setPoints] = React.useState([
    { id: 1, name: 'Acceso peatonal', t: '06:08', done: true },
    { id: 2, name: 'Estacionamiento E1', t: '06:24', done: true },
    { id: 3, name: 'Sala servidores', t: '06:41', done: true },
    { id: 4, name: 'Pasillo norte 2P', t: '07:02', done: true, current: false },
    { id: 5, name: 'Sala de máquinas', t: null, done: false, current: true },
    { id: 6, name: 'Salida emergencia', t: null, done: false },
    { id: 7, name: 'Estacionamiento E2', t: null, done: false },
    { id: 8, name: 'Caseta principal', t: null, done: false },
  ]);
  const [elapsed, setElapsed] = React.useState(54 * 60 + 12);
  React.useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const done = points.filter(p => p.done).length;

  const markDone = () => {
    setPoints(ps => {
      const idx = ps.findIndex(p => p.current);
      if (idx === -1) return ps;
      const next = [...ps];
      const now = new Date();
      const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      next[idx] = { ...next[idx], done: true, current: false, t };
      if (idx + 1 < next.length) next[idx + 1] = { ...next[idx + 1], current: true };
      return next;
    });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: M.bg, overflow: 'hidden' }}>
      <MHeader title="Rondín T-7"
        subtitle={`${done} de ${points.length} puntos · 54 min`}
        onBack={() => go('home')}
        right={
          <MPill tone="danger" dot style={{ background: '#FEE2E2', color: M.danger }}>
            <span style={{ fontFamily: 'IBM Plex Mono' }}>REC</span>
          </MPill>
        }
      />

      {/* Map */}
      <div style={{ position: 'relative', height: 280, margin: '0 18px', borderRadius: 18, overflow: 'hidden', border: `1px solid ${M.border}` }}>
        <MapMockup points={points} />
        {/* Floating timer */}
        <div style={{
          position: 'absolute', top: 12, left: 12,
          background: 'rgba(11,18,32,0.92)', backdropFilter: 'blur(8px)',
          color: '#fff', padding: '8px 12px', borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: 999, background: '#10B981', animation: 'patPulse 1.2s ease-in-out infinite' }} />
          <div>
            <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Cronómetro</div>
            <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 14, fontWeight: 500, letterSpacing: 0.2, fontVariantNumeric: 'tabular-nums' }}>
              {fmt(elapsed)}
            </div>
          </div>
        </div>
        {/* Map controls */}
        <div style={{ position: 'absolute', right: 10, top: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[<Icons.plus size={18} key="p" />, <span key="m" style={{ fontSize: 18, fontWeight: 600, color: M.text }}>−</span>].map((ic, i) => (
            <button key={i} style={{
              width: 36, height: 36, borderRadius: 10,
              background: '#fff', border: `1px solid ${M.border}`, color: M.text,
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}>{ic}</button>
          ))}
        </div>
        {/* Recenter */}
        <button style={{
          position: 'absolute', right: 10, bottom: 10,
          width: 36, height: 36, borderRadius: 10,
          background: M.primary, border: 'none', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(14,165,233,0.4)',
        }}>
          <Icons.pin size={18} strokeWidth={2} />
        </button>
        <style>{`@keyframes patPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
      </div>

      {/* Points list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px 8px' }}>
        <MSectionTitle style={{ padding: 0, marginBottom: 8 }}>Puntos de control</MSectionTitle>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 14, top: 14, bottom: 14, width: 2,
            background: `linear-gradient(180deg, ${M.success} 0%, ${M.success} ${(done / points.length) * 100}%, ${M.border} ${(done / points.length) * 100}%)`,
          }} />
          {points.map((p, i) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '8px 0', position: 'relative',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 999, zIndex: 1, flexShrink: 0,
                background: p.done ? M.success : p.current ? M.primary : M.surface,
                border: `2px solid ${p.done ? M.success : p.current ? M.primary : M.borderStrong}`,
                color: p.done || p.current ? '#fff' : M.textMute,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'IBM Plex Mono', fontSize: 12, fontWeight: 600,
                boxShadow: p.current ? `0 0 0 4px rgba(14,165,233,0.18)` : 'none',
              }}>
                {p.done ? <Icons.check size={14} strokeWidth={3} /> : p.id}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 14.5, fontWeight: p.current ? 600 : 500,
                  color: p.done ? M.textMute : M.text,
                  textDecoration: p.done ? 'none' : 'none',
                }}>{p.name}</div>
                <div style={{ fontSize: 12, color: M.textMute, fontFamily: 'IBM Plex Mono', marginTop: 1 }}>
                  {p.t ? `Confirmado ${p.t}` : p.current ? 'Próximo punto' : '—'}
                </div>
              </div>
              {p.current && <MPill tone="primary">Aquí</MPill>}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        padding: '12px 18px 16px', background: M.bg,
        borderTop: `1px solid ${M.border}`, flexShrink: 0,
      }}>
        <MBtn variant="primary"
          icon={<Icons.check size={20} strokeWidth={2.4} />}
          onClick={markDone}
          disabled={done === points.length}
        >
          {done === points.length ? 'Rondín completo' : `Marcar punto ${points.find(p => p.current)?.id || ''} completado`}
        </MBtn>
      </div>
    </div>
  );
}

// Map mockup — abstract Mapbox-dark-ish stylized
function MapMockup({ points }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#1A2540' }}>
      <svg viewBox="0 0 360 280" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <linearGradient id="mapBg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#1F2D4A" />
            <stop offset="100%" stopColor="#101A30" />
          </linearGradient>
        </defs>
        <rect width="360" height="280" fill="url(#mapBg)" />
        <rect width="360" height="280" fill="url(#grid)" />
        {/* Buildings */}
        {[
          [40, 30, 80, 50], [50, 100, 60, 40], [140, 60, 90, 80], [250, 40, 80, 60],
          [240, 130, 60, 70], [30, 170, 80, 70], [130, 170, 80, 70], [240, 220, 90, 40],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="3"
            fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.07)" />
        ))}
        {/* Streets - main */}
        <path d="M0 90 L360 90 M0 220 L360 220 M120 0 L120 280 M230 0 L230 280"
          stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
        <path d="M0 90 L360 90 M0 220 L360 220 M120 0 L120 280 M230 0 L230 280"
          stroke="rgba(255,255,255,0.02)" strokeWidth="1" />

        {/* Route path (expected = dashed; actual = solid bright) */}
        <path d="M55 250 Q 80 200, 75 150 T 175 95 T 280 110 Q 320 130, 310 200"
          stroke="rgba(14,165,233,0.3)" strokeWidth="3" fill="none" strokeDasharray="6 4" />
        {/* Actual traveled */}
        <path d="M55 250 Q 80 200, 75 150 T 175 95"
          stroke="#0EA5E9" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Point markers */}
        {[
          [55, 250, 1, true],
          [75, 195, 2, true],
          [75, 150, 3, true],
          [125, 115, 4, true],
          [175, 95, 5, 'current'],
          [228, 100, 6, false],
          [280, 110, 7, false],
          [310, 200, 8, false],
        ].map(([x, y, n, state], i) => (
          <g key={i}>
            {state === 'current' && (
              <circle cx={x} cy={y} r="14" fill="rgba(14,165,233,0.25)">
                <animate attributeName="r" values="10;18;10" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0;0.5" dur="1.8s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={x} cy={y} r="9"
              fill={state === true ? '#10B981' : state === 'current' ? '#0EA5E9' : '#3A4868'}
              stroke="#fff" strokeWidth="2" />
            <text x={x} y={y + 3.5} textAnchor="middle"
              style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, fill: '#fff', fontWeight: 600 }}>{n}</text>
          </g>
        ))}

        {/* Guard live position */}
        <g>
          <circle cx="175" cy="95" r="18" fill="rgba(14,165,233,0.18)" />
          <circle cx="175" cy="95" r="10" fill="#0EA5E9" stroke="#fff" strokeWidth="3" />
        </g>

        {/* North + scale */}
        <g transform="translate(326, 18)">
          <circle r="11" fill="rgba(11,18,32,0.7)" stroke="rgba(255,255,255,0.15)" />
          <text textAnchor="middle" y="3" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: '#fff', fontWeight: 600 }}>N</text>
        </g>
        <g transform="translate(12, 264)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#fff" strokeWidth="1.5" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#fff" strokeWidth="1.5" />
          <line x1="40" y1="-3" x2="40" y2="3" stroke="#fff" strokeWidth="1.5" />
          <text x="20" y="-6" textAnchor="middle" style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, fill: 'rgba(255,255,255,0.7)' }}>50 m</text>
        </g>
      </svg>
    </div>
  );
}

// =========================================================================
// S.O.S. — Pantalla 1: Confirmar (hold to send)
// =========================================================================
function ScreenSOSConfirm({ go }) {
  const [hold, setHold] = React.useState(0);
  const [sending, setSending] = React.useState(false);
  const intervalRef = React.useRef(null);

  const start = () => {
    if (sending) return;
    intervalRef.current = setInterval(() => {
      setHold(h => {
        if (h >= 100) {
          clearInterval(intervalRef.current);
          setSending(true);
          setTimeout(() => go('sos-sent'), 1200);
          return 100;
        }
        return h + 100 / 30; // 3s
      });
    }, 100);
  };
  const stop = () => {
    if (sending) return;
    clearInterval(intervalRef.current);
    setHold(0);
  };
  React.useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', position: 'relative',
      background: `radial-gradient(circle at center, ${M.danger} 0%, ${M.dangerDeep} 100%)`,
      color: '#fff', overflow: 'hidden',
    }}>
      {/* Animated rings */}
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
          width: 200 + i * 80, height: 200 + i * 80, borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.18)',
          animation: `patSosRing 2.4s ${i * 0.6}s ease-out infinite`,
        }} />
      ))}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px' }}>
        <button onClick={() => go('home')} style={{
          width: 40, height: 40, borderRadius: 999, border: 'none',
          background: 'rgba(255,255,255,0.16)', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icons.x size={20} strokeWidth={2.2} />
        </button>
        <MPill tone="dark" style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', fontFamily: 'IBM Plex Mono' }}>
          MODO EMERGENCIA
        </MPill>
      </div>

      <div style={{ padding: '0 28px', marginTop: 24, textAlign: 'center' }}>
        <h1 style={{
          margin: 0, fontFamily: 'IBM Plex Sans', fontSize: 32, fontWeight: 700,
          letterSpacing: -0.8, lineHeight: 1.1, textWrap: 'balance',
        }}>¿Necesitás ayuda?</h1>
        <p style={{
          margin: '12px 0 0', fontSize: 15, color: 'rgba(255,255,255,0.85)',
          lineHeight: 1.45, textWrap: 'pretty',
        }}>Mantené el botón presionado <strong>3 segundos</strong> para enviar tu ubicación al supervisor de turno.</p>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <button
          onMouseDown={start} onMouseUp={stop} onMouseLeave={stop}
          onTouchStart={start} onTouchEnd={stop}
          style={{
            width: 200, height: 200, borderRadius: '50%',
            background: '#fff', color: M.danger, border: 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', position: 'relative',
            boxShadow: '0 24px 48px rgba(0,0,0,0.35), inset 0 -6px 0 rgba(0,0,0,0.08)',
            fontFamily: 'IBM Plex Sans', fontWeight: 700,
            transform: hold > 0 ? 'scale(0.96)' : 'scale(1)', transition: 'transform 0.1s',
          }}
        >
          {/* Progress ring */}
          <svg width="200" height="200" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
            <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(220,38,38,0.15)" strokeWidth="6" />
            <circle cx="100" cy="100" r="92" fill="none" stroke={M.danger} strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 92}`} strokeDashoffset={`${2 * Math.PI * 92 * (1 - hold / 100)}`}
              strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
          </svg>
          <div style={{ fontSize: 56, lineHeight: 1, letterSpacing: -2 }}>SOS</div>
          <div style={{ fontSize: 11.5, marginTop: 4, letterSpacing: 1, color: '#7F1D1D', fontWeight: 600 }}>
            {sending ? 'ENVIANDO...' : hold > 0 ? `${Math.ceil(3 - hold / 33.3)}s` : 'MANTENÉ PRESIONADO'}
          </div>
        </button>
      </div>

      <div style={{ padding: '0 18px 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          padding: '12px 14px', borderRadius: 12,
          background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icons.pin size={16} />
          <div style={{ flex: 1, fontSize: 13, fontFamily: 'IBM Plex Sans' }}>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Ubicación: </span>
            <span style={{ fontFamily: 'IBM Plex Mono', letterSpacing: 0.2 }}>−34.5840, −58.4173</span>
          </div>
          <span style={{ fontSize: 10, color: '#A7F3D0', fontFamily: 'IBM Plex Mono', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#10B981' }} />
            GPS ±3m
          </span>
        </div>
        <button onClick={() => go('home')} style={{
          background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#fff',
          height: 48, borderRadius: 12, cursor: 'pointer',
          fontFamily: 'IBM Plex Sans', fontWeight: 500, fontSize: 14.5,
        }}>Cancelar — falsa alarma</button>
      </div>

      <style>{`
        @keyframes patSosRing {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// S.O.S. — Sent / confirmation
function ScreenSOSSent({ go }) {
  const [secs, setSecs] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setSecs(s => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: M.dangerDeep, color: '#fff', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 6,
        background: M.danger, animation: 'patSosBar 2s linear infinite',
        backgroundImage: 'linear-gradient(90deg, transparent, #fff, transparent)',
        backgroundSize: '40% 100%', backgroundRepeat: 'no-repeat',
      }} />
      <div style={{ padding: '24px 18px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <MPill tone="danger" style={{ background: 'rgba(0,0,0,0.3)', color: '#FECACA', fontFamily: 'IBM Plex Mono' }}>
          ALERTA #SOS-0429 · ACTIVA
        </MPill>
        <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
          {String(Math.floor(secs / 60)).padStart(2, '0')}:{String(secs % 60).padStart(2, '0')}
        </span>
      </div>

      <div style={{ padding: '36px 28px 0', textAlign: 'center' }}>
        <div style={{
          width: 96, height: 96, borderRadius: '50%', margin: '0 auto 24px',
          background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icons.check size={48} strokeWidth={2.2} />
        </div>
        <h1 style={{
          margin: 0, fontFamily: 'IBM Plex Sans', fontSize: 28, fontWeight: 700,
          letterSpacing: -0.6, lineHeight: 1.15, textWrap: 'balance',
        }}>Alerta enviada al supervisor</h1>
        <p style={{
          margin: '12px 0 0', fontSize: 15, color: 'rgba(255,255,255,0.78)', lineHeight: 1.45, textWrap: 'pretty',
        }}>L. Acosta fue notificado y está en camino. Quedate en un lugar seguro.</p>
      </div>

      <div style={{ padding: '32px 18px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { t: '07:48:12', label: 'Alerta enviada · GPS adjunto', done: true },
          { t: '07:48:15', label: 'Supervisor notificado', done: true },
          { t: '07:48:34', label: 'L. Acosta confirmó · "Voy"', done: true, ok: true },
          { t: null, label: 'Atención en sitio', done: false },
        ].map((r, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 12,
            background: r.done ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: 999,
              background: r.done ? (r.ok ? '#10B981' : 'rgba(255,255,255,0.18)') : 'transparent',
              border: r.done ? 'none' : '2px dashed rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              {r.done && <Icons.check size={14} strokeWidth={3} />}
            </div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{r.label}</div>
            {r.t && <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11.5, color: 'rgba(255,255,255,0.55)' }}>{r.t}</span>}
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ padding: '0 18px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <MBtn variant="primary" icon={<Icons.chat size={18} />}>Hablar con supervisor</MBtn>
        <button onClick={() => go('home')} style={{
          background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#fff',
          height: 48, borderRadius: 12, cursor: 'pointer',
          fontFamily: 'IBM Plex Sans', fontWeight: 500, fontSize: 14.5,
        }}>Cerrar alerta</button>
      </div>
      <style>{`
        @keyframes patSosBar {
          0% { background-position: -40% 0; }
          100% { background-position: 140% 0; }
        }
      `}</style>
    </div>
  );
}

// =========================================================================
// CHECKLIST — Cambio de turno
// =========================================================================
function ScreenChecklist({ go }) {
  const [items, setItems] = React.useState([
    { id: 1, group: 'Cámaras', label: 'Cámara 1 — Acceso peatonal · grabando', done: true },
    { id: 2, group: 'Cámaras', label: 'Cámara 2 — Estacionamiento E1 · grabando', done: true },
    { id: 3, group: 'Cámaras', label: 'Cámara 3 — Estacionamiento E2 · sin señal', done: false, warning: true },
    { id: 4, group: 'Cámaras', label: 'Cámara 4 — Pasillo norte · grabando', done: true },
    { id: 5, group: 'Llaves', label: 'Llavero maestro completo (12 piezas)', done: true },
    { id: 6, group: 'Llaves', label: 'Llave caseta principal', done: false },
    { id: 7, group: 'Equipos', label: 'Radio Motorola — batería 80%', done: true },
    { id: 8, group: 'Equipos', label: 'Linterna LED · 2 baterías repuesto', done: false },
    { id: 9, group: 'Equipos', label: 'Cuaderno de novedades actualizado', done: true },
  ]);
  const [notes, setNotes] = React.useState('Cámara 3 sin señal desde 11:20. Se notificó a mantenimiento (ticket #4821).');
  const [photoTaken, setPhotoTaken] = React.useState(true);
  const [signed, setSigned] = React.useState(false);

  const toggle = id => setItems(xs => xs.map(x => x.id === id ? { ...x, done: !x.done, warning: false } : x));
  const groups = ['Cámaras', 'Llaves', 'Equipos'];
  const total = items.length;
  const done = items.filter(i => i.done).length;

  return (
    <MScreen>
      <MHeader title="Cambio de turno"
        subtitle={`Turno 06:00 → 14:00 · ${done}/${total} items`}
        onBack={() => go('home')}
      />

      {/* Progress strip */}
      <div style={{ padding: '0 18px 16px' }}>
        <div style={{
          background: M.surface, border: `1px solid ${M.border}`, borderRadius: 14, padding: '14px 16px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontSize: 12, color: M.textMute, letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600 }}>Progreso</div>
            <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 13, fontWeight: 600 }}>{done}/{total}</div>
          </div>
          <div style={{ height: 6, background: M.bgAlt, borderRadius: 999, marginTop: 8, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(done / total) * 100}%`, background: M.success, borderRadius: 999, transition: 'width 0.3s' }} />
          </div>
        </div>
      </div>

      {/* Items */}
      <div style={{ padding: '0 18px' }}>
        {groups.map(g => (
          <div key={g} style={{ marginBottom: 16 }}>
            <MSectionTitle style={{ padding: 0 }}>{g}</MSectionTitle>
            <div style={{
              background: M.surface, border: `1px solid ${M.border}`, borderRadius: 14, overflow: 'hidden',
            }}>
              {items.filter(i => i.group === g).map((it, idx, arr) => (
                <button key={it.id} onClick={() => toggle(it.id)} style={{
                  width: '100%', textAlign: 'left', background: 'transparent', border: 'none',
                  padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                  borderTop: idx ? `1px solid ${M.border}` : 'none',
                  fontFamily: 'IBM Plex Sans',
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 8,
                    background: it.done ? M.success : 'transparent',
                    border: `1.8px solid ${it.done ? M.success : it.warning ? M.warning : M.borderStrong}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                    flexShrink: 0,
                  }}>
                    {it.done && <Icons.check size={14} strokeWidth={3} />}
                  </div>
                  <div style={{
                    flex: 1, fontSize: 14.5, fontWeight: 500,
                    color: it.done ? M.textMute : M.text,
                    textDecoration: it.done ? 'line-through' : 'none',
                  }}>{it.label}</div>
                  {it.warning && !it.done && <MPill tone="warning">Atención</MPill>}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Observaciones */}
        <MSectionTitle style={{ padding: 0 }}>Observaciones</MSectionTitle>
        <textarea
          value={notes} onChange={e => setNotes(e.target.value)}
          style={{
            width: '100%', minHeight: 88, padding: '12px 14px', borderRadius: 12,
            border: `1.5px solid ${M.border}`, background: M.surface,
            fontFamily: 'IBM Plex Sans', fontSize: 14.5, color: M.text, resize: 'vertical',
            outline: 'none', boxSizing: 'border-box',
          }}
        />

        {/* Foto del estado del área */}
        <div style={{ marginTop: 16 }}>
          <MSectionTitle style={{ padding: 0 }}>Foto del estado del área</MSectionTitle>
          {photoTaken ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <MPlaceholder label="ESTACIONAMIENTO E1" height={88} rounded={12} />
              <div style={{
                width: 88, height: 88, borderRadius: 12,
                background: M.surfaceAlt, border: `1.5px dashed ${M.borderStrong}`,
                color: M.textMute, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icons.plus size={20} />
                <span style={{ fontSize: 10, marginTop: 2, fontFamily: 'IBM Plex Sans' }}>Otra</span>
              </div>
            </div>
          ) : (
            <button onClick={() => setPhotoTaken(true)} style={{
              width: '100%', height: 88, borderRadius: 12,
              background: M.surfaceAlt, border: `1.5px dashed ${M.borderStrong}`,
              color: M.text2, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              fontFamily: 'IBM Plex Sans', fontWeight: 500, fontSize: 14.5,
            }}>
              <Icons.camera size={22} />
              <span>Capturar foto</span>
            </button>
          )}
        </div>

        {/* Signature */}
        <div style={{ marginTop: 16 }}>
          <MSectionTitle style={{ padding: 0 }}>Firma del guardia saliente</MSectionTitle>
          <button onClick={() => setSigned(s => !s)} style={{
            width: '100%', height: 100, borderRadius: 12,
            background: signed ? M.surface : M.surfaceAlt,
            border: `1.5px ${signed ? 'solid' : 'dashed'} ${signed ? M.border : M.borderStrong}`,
            color: M.text2, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {signed ? (
              <svg width="180" height="48" viewBox="0 0 180 48" fill="none">
                <path d="M8 32 C 20 8, 28 14, 36 24 C 46 40, 52 26, 62 18 C 74 12, 82 30, 96 26 C 112 22, 116 12, 130 14 C 140 18, 144 32, 160 26 C 170 22, 172 26, 175 20"
                  stroke={M.text} strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: M.text2, fontFamily: 'IBM Plex Sans', fontWeight: 500 }}>
                <Icons.signature size={22} />
                <span>Firmar para cerrar turno</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Action */}
      <div style={{ padding: '24px 18px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <MBtn variant="dark" disabled={!signed}
          icon={<Icons.power size={18} strokeWidth={2} />}
          onClick={() => go('home')}
        >
          Firmar y cerrar turno
        </MBtn>
        <div style={{ fontSize: 12, color: M.textMute, textAlign: 'center', fontFamily: 'IBM Plex Sans' }}>
          Próximo turno: <strong style={{ color: M.text }}>14:00 — J. Pereyra</strong>
        </div>
      </div>
    </MScreen>
  );
}

Object.assign(window, {
  ScreenForm, ScreenRondin, MapMockup, ScreenSOSConfirm, ScreenSOSSent, ScreenChecklist,
});
