// Patrulla — Web maps (Mapbox-dark stylized)
// CityMap: large live map with guards; RouteMap: real vs expected route

const MAP_GUARDS_BASE = [
  { id: 'G-01', name: 'Martín Rodríguez', x: 280, y: 220, status: 'on', site: 'Torre Norte', round: 'T-7' },
  { id: 'G-02', name: 'Julia Pereyra',    x: 540, y: 320, status: 'on', site: 'Torre Norte' },
  { id: 'G-03', name: 'Diego Salvatierra', x: 760, y: 180, status: 'on', site: 'Acceso E1' },
  { id: 'G-04', name: 'Natalia Vera',     x: 380, y: 460, status: 'sos', site: 'Estacionamiento E2', alert: true },
  { id: 'G-05', name: 'Esteban Quiroga',  x: 920, y: 380, status: 'on', site: 'Caseta principal' },
  { id: 'G-06', name: 'Romina Suárez',    x: 660, y: 480, status: 'on', site: 'Sala servidores' },
  { id: 'G-07', name: 'Bruno Cáceres',    x: 180, y: 360, status: 'off', site: 'Salida emergencia' },
  { id: 'G-08', name: 'Florencia Torres', x: 840, y: 540, status: 'on', site: 'Torre Sur' },
];

function CityMap({ height = 540, guards = MAP_GUARDS_BASE, onGuard }) {
  const t = useT();
  return (
    <div style={{
      position: 'relative', height, borderRadius: 12, overflow: 'hidden',
      background: t.bg2, border: `1px solid ${t.border}`,
    }}>
      <svg viewBox="0 0 1100 600" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="cityGrid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M50 0H0V50" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
          </pattern>
          <linearGradient id="cityBg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0F1A30" />
            <stop offset="100%" stopColor="#070C18" />
          </linearGradient>
          <radialGradient id="vignette" cx="50%" cy="50%" r="60%">
            <stop offset="60%" stopColor="rgba(0,0,0,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
          </radialGradient>
        </defs>
        <rect width="1100" height="600" fill="url(#cityBg)" />
        <rect width="1100" height="600" fill="url(#cityGrid)" />

        {/* Water / large block */}
        <path d="M0 480 Q 200 460, 380 500 T 760 500 T 1100 470 L 1100 600 L 0 600 Z"
          fill="rgba(8,30,52,0.45)" />
        <path d="M0 480 Q 200 460, 380 500 T 760 500 T 1100 470"
          stroke="rgba(56,109,166,0.3)" strokeWidth="1" fill="none" />

        {/* Buildings */}
        {[
          [60, 60, 120, 80], [200, 80, 80, 60], [310, 50, 90, 120], [420, 70, 70, 90],
          [510, 60, 120, 70], [650, 80, 100, 80], [770, 50, 130, 120], [920, 80, 100, 70],
          [60, 200, 140, 90], [220, 230, 110, 70], [350, 220, 70, 100], [440, 200, 130, 90],
          [590, 240, 100, 80], [710, 230, 80, 70], [810, 220, 110, 100], [940, 220, 130, 90],
          [60, 350, 130, 100], [210, 340, 90, 110], [320, 360, 100, 70], [440, 360, 70, 90],
          [530, 350, 120, 100], [670, 380, 100, 70], [790, 380, 120, 60], [930, 360, 130, 80],
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h}
              fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" rx="2" />
            {h > 80 && <rect x={x + 6} y={y + 6} width={w - 12} height={Math.min(8, h - 12)}
              fill="rgba(14,165,233,0.08)" />}
          </g>
        ))}

        {/* Main streets */}
        <g stroke="rgba(255,255,255,0.04)" strokeWidth="16" fill="none">
          <path d="M0 175 L1100 175" />
          <path d="M0 325 L1100 325" />
          <path d="M200 0 L200 480" />
          <path d="M450 0 L450 480" />
          <path d="M700 0 L700 480" />
          <path d="M900 0 L900 480" />
        </g>
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="6 6" fill="none">
          <path d="M0 175 L1100 175" />
          <path d="M0 325 L1100 325" />
          <path d="M200 0 L200 480" />
          <path d="M450 0 L450 480" />
          <path d="M700 0 L700 480" />
          <path d="M900 0 L900 480" />
        </g>

        {/* Site boundary highlights */}
        <rect x="40" y="40" width="380" height="280" fill="none"
          stroke="rgba(14,165,233,0.25)" strokeWidth="1" strokeDasharray="4 4" rx="4" />
        <text x="55" y="60" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: 'rgba(14,165,233,0.7)', letterSpacing: 0.4 }}>SITIO · TORRE NORTE</text>

        <rect x="450" y="40" width="380" height="280" fill="none"
          stroke="rgba(167,139,250,0.18)" strokeWidth="1" strokeDasharray="4 4" rx="4" />
        <text x="465" y="60" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: 'rgba(167,139,250,0.6)', letterSpacing: 0.4 }}>SITIO · TORRE SUR</text>

        <rect x="850" y="40" width="220" height="420" fill="none"
          stroke="rgba(34,197,94,0.18)" strokeWidth="1" strokeDasharray="4 4" rx="4" />
        <text x="864" y="60" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: 'rgba(34,197,94,0.6)', letterSpacing: 0.4 }}>SITIO · LOGÍSTICA</text>

        {/* Recent route trace (Martin's rondín) */}
        <path d="M 260 240 Q 220 180, 260 140 T 360 140 T 420 240"
          stroke="rgba(14,165,233,0.5)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 420 240 L 280 220"
          stroke="rgba(14,165,233,0.25)" strokeWidth="2" fill="none" strokeDasharray="3 4" />

        {/* Guards */}
        {guards.map(g => (
          <g key={g.id} style={{ cursor: 'pointer' }} onClick={() => onGuard?.(g)}>
            {g.status === 'sos' && (
              <>
                <circle cx={g.x} cy={g.y} r="40" fill="rgba(239,68,68,0.18)">
                  <animate attributeName="r" values="20;40;20" dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="1.6s" repeatCount="indefinite" />
                </circle>
                <circle cx={g.x} cy={g.y} r="22" fill="rgba(239,68,68,0.25)" />
              </>
            )}
            {g.status === 'on' && (
              <circle cx={g.x} cy={g.y} r="20" fill="rgba(14,165,233,0.15)" />
            )}
            <circle cx={g.x} cy={g.y} r="11"
              fill={g.status === 'sos' ? '#EF4444' : g.status === 'on' ? '#0EA5E9' : '#4D5A75'}
              stroke="#fff" strokeWidth="2.5" />
            <text x={g.x} y={g.y + 3.5} textAnchor="middle"
              style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, fill: '#fff', fontWeight: 700, letterSpacing: 0.2 }}>
              {g.id.slice(-2)}
            </text>

            {/* Label callout */}
            {(g.status === 'sos' || g.id === 'G-01') && (
              <g transform={`translate(${g.x + 16}, ${g.y - 24})`}>
                <rect x="0" y="0" width="148" height="36" rx="6"
                  fill={g.status === 'sos' ? '#7F1D1D' : 'rgba(11,17,31,0.92)'}
                  stroke={g.status === 'sos' ? '#EF4444' : 'rgba(255,255,255,0.1)'} />
                <text x="9" y="14" style={{ fontFamily: 'IBM Plex Sans', fontSize: 10.5, fill: '#fff', fontWeight: 600 }}>
                  {g.name.length > 18 ? g.name.slice(0, 18) + '…' : g.name}
                </text>
                <text x="9" y="28" style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, fill: g.status === 'sos' ? '#FECACA' : 'rgba(255,255,255,0.6)' }}>
                  {g.status === 'sos' ? `S.O.S · ${g.site}` : `${g.id} · ${g.site}`}
                </text>
              </g>
            )}
          </g>
        ))}

        <rect width="1100" height="600" fill="url(#vignette)" pointerEvents="none" />
      </svg>

      {/* Top overlay: legend + zoom */}
      <div style={{
        position: 'absolute', top: 14, left: 14, right: 14,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12,
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 10px', borderRadius: 9,
          background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(8px)',
          border: `1px solid ${t.border}`, pointerEvents: 'auto',
        }}>
          <Tag tone="primary" dot>En turno</Tag>
          <Tag tone="danger" dot>S.O.S.</Tag>
          <Tag tone="default" dot style={{ color: t.textMute }}>Fuera</Tag>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, pointerEvents: 'auto' }}>
          {[<Icons.plus size={16} key="p" />, <span key="m" style={{ fontSize: 16, fontWeight: 700, lineHeight: 1 }}>−</span>, <Icons.pin size={16} key="r" />].map((ic, i) => (
            <button key={i} style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(8px)',
              border: `1px solid ${t.border}`, color: t.text2, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{ic}</button>
          ))}
        </div>
      </div>

      {/* Bottom overlay: clock + scale */}
      <div style={{
        position: 'absolute', bottom: 14, left: 14, right: 14,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px', borderRadius: 9,
          background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(8px)',
          border: `1px solid ${t.border}`, pointerEvents: 'auto',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: t.success, animation: 'patPulseW 1.4s ease-in-out infinite' }} />
          <span style={{ fontSize: 11.5, color: t.text, fontFamily: 'IBM Plex Mono', letterSpacing: 0.3 }}>EN VIVO · 19/05/2026 · 07:48:12</span>
        </div>

        <div style={{
          padding: '6px 12px', borderRadius: 9,
          background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(8px)',
          border: `1px solid ${t.border}`, color: t.textMute,
          fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 0.3, pointerEvents: 'auto',
        }}>—34.5840, −58.4173 · ±3m</div>
      </div>
      <style>{`@keyframes patPulseW { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
    </div>
  );
}

// Route detail map (real vs expected for a single rondín)
function RouteDetailMap({ height = 420 }) {
  const t = useT();
  return (
    <div style={{
      position: 'relative', height, borderRadius: 12, overflow: 'hidden',
      background: t.bg2, border: `1px solid ${t.border}`,
    }}>
      <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="rdGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>
          <linearGradient id="rdBg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0F1A30" />
            <stop offset="100%" stopColor="#070C18" />
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#rdBg)" />
        <rect width="800" height="420" fill="url(#rdGrid)" />

        {/* Building outlines */}
        {[
          [40, 40, 200, 140], [280, 40, 160, 90], [480, 40, 280, 160],
          [40, 220, 160, 160], [240, 250, 100, 100], [380, 240, 180, 120], [600, 240, 160, 140],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h}
            fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" rx="3" />
        ))}

        {/* Streets */}
        <g stroke="rgba(255,255,255,0.04)" strokeWidth="14">
          <path d="M0 210 L800 210" />
          <path d="M260 0 L260 420" />
          <path d="M450 0 L450 420" />
        </g>

        {/* Expected route (dashed) */}
        <path d="M 90 360 L 90 280 L 200 200 L 260 200 L 370 110 L 530 110 L 680 110 L 680 300 L 480 320 L 280 340 L 90 360"
          stroke="rgba(167,139,250,0.7)" strokeWidth="2.5" fill="none"
          strokeDasharray="7 4" strokeLinecap="round" />

        {/* Actual route (solid bright) */}
        <path d="M 90 360 L 90 280 L 200 200 L 260 200 L 250 160 L 370 120 L 530 110 L 680 130 L 670 280 L 480 320 L 280 350 L 90 360"
          stroke="#0EA5E9" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Checkpoints */}
        {[
          [90, 360, 1, '06:08', 'ok'],
          [90, 280, 2, '06:24', 'ok'],
          [200, 200, 3, '06:41', 'ok'],
          [370, 115, 4, '07:02', 'late'],
          [530, 110, 5, '07:14', 'ok'],
          [680, 200, 6, '07:31', 'ok'],
          [480, 320, 7, '07:42', 'ok'],
          [90, 360, 8, '—', 'pending'],
        ].slice(0, 7).map(([x, y, n, time, status], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="14"
              fill={status === 'late' ? '#F59E0B' : status === 'pending' ? '#1A2235' : '#22C55E'}
              stroke="#fff" strokeWidth="2.5" />
            <text x={x} y={y + 3.5} textAnchor="middle" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: '#fff', fontWeight: 700 }}>{n}</text>
            <g transform={`translate(${x + 18}, ${y - 18})`}>
              <rect x="0" y="0" width="56" height="20" rx="4"
                fill="rgba(11,17,31,0.92)" stroke="rgba(255,255,255,0.08)" />
              <text x="6" y="13.5" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: '#fff' }}>{time}</text>
            </g>
          </g>
        ))}

        {/* Start marker */}
        <g transform="translate(70, 380)">
          <rect width="40" height="20" rx="4" fill="#0EA5E9" />
          <text x="20" y="13.5" textAnchor="middle" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: '#fff', fontWeight: 700 }}>INI</text>
        </g>
      </svg>

      {/* Legend */}
      <div style={{
        position: 'absolute', bottom: 14, right: 14,
        padding: '8px 12px', borderRadius: 9,
        background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(8px)',
        border: `1px solid ${t.border}`,
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 18, height: 3, background: '#0EA5E9', borderRadius: 1 }} />
          <span style={{ fontSize: 11, color: t.text2 }}>Ruta real</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 18, height: 3, background: t.accent, borderRadius: 1, backgroundImage: 'repeating-linear-gradient(90deg, #A78BFA 0 4px, transparent 4px 7px)' }} />
          <span style={{ fontSize: 11, color: t.text2 }}>Ruta esperada</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CityMap, RouteDetailMap, MAP_GUARDS_BASE });
