// Patrulla — Web screens 1: Dashboard, Visitors, Rounds

// =========================================================================
// DASHBOARD
// =========================================================================
function WebDashboard() {
  const t = useT();
  const tr = useTr();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: 24 }}>
      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label={tr.activeGuards} value="12" sub="de 14 programados" tone="primary"
          icon={<Icons.shieldCheck size={18} />}
          delta={{ tone: 'up', value: '+2', note: 'vs. ayer' }} />
        <Kpi label={tr.visitorsToday} value="48" sub="entradas registradas"
          icon={<Icons.users size={18} />}
          delta={{ tone: 'up', value: '+12%', note: 'sem. anterior' }} />
        <Kpi label={tr.roundsDone} value="23" sub="de 32 (72%)" tone="success"
          icon={<Icons.route size={18} />}
          delta={{ tone: 'neutral', value: '−1', note: 'pendientes' }} />
        <Kpi label={tr.sosPending} value="2" sub="requiere atención" tone="danger"
          icon={<Icons.sos size={18} />}
          delta={{ tone: 'down', value: 'ALTA', note: 'prioridad' }} />
      </div>

      {/* Map + side panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: 14 }}>
        <Panel title={tr.liveMap} subtitle="Posición de cada guardia activo · actualizado 07:48:12"
          action={
            <div style={{ display: 'flex', gap: 6 }}>
              <Tag tone="success" dot mono>EN VIVO</Tag>
              <WBtn size="sm" icon={<Icons.refresh size={14} />}>Refrescar</WBtn>
              <WBtn size="sm" variant="solid" iconRight={<Icons.chevronDown size={14} />}>Vista completa</WBtn>
            </div>
          }
          padded={false}
          style={{ minHeight: 580 }}
        >
          <div style={{ padding: 14, height: '100%' }}>
            <CityMap height={552} />
          </div>
        </Panel>

        {/* Side: alerts + activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Panel title={tr.alerts} subtitle="Atención inmediata requerida"
            action={<Tag tone="danger" mono>2 ACTIVAS</Tag>}
            padded={false}
            style={{ flex: '0 0 auto' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { id: '#SOS-0429', guard: 'Natalia Vera', site: 'Estacionamiento E2', t: 'hace 02:14', urgent: true },
                { id: '#SOS-0428', guard: 'Bruno Cáceres', site: 'Salida emergencia', t: 'hace 14:08' },
              ].map((a, i) => (
                <div key={a.id} style={{
                  padding: '12px 16px',
                  borderTop: i ? `1px solid ${t.border}` : 'none',
                  background: a.urgent ? t.dangerDim : 'transparent',
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: t.danger, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    boxShadow: a.urgent ? `0 0 0 4px ${t.dangerDim}` : 'none',
                  }}>
                    <Icons.sos size={15} strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: t.text }}>{a.guard}</span>
                      <span style={{ fontSize: 10.5, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>{a.id}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: t.textMute, marginTop: 2 }}>
                      <Icons.pin size={11} strokeWidth={1.8} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                      {a.site} · {a.t}
                    </div>
                    {a.urgent && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        <WBtn size="sm" variant="primary" icon={<Icons.chat size={13} />}>Atender</WBtn>
                        <WBtn size="sm" variant="solid">Ver mapa</WBtn>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title={tr.activity} subtitle="Eventos recientes"
            action={<WBtn size="sm" iconRight={<Icons.arrowRight size={12} />}>{tr.viewAll}</WBtn>}
            padded={false}
            style={{ flex: 1 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { icon: 'check', tone: 'success', text: 'Punto de control 4/8', who: 'Martín Rodríguez', t: '07:42' },
                { icon: 'users', tone: 'primary', text: 'Visitante registrado #VIS-3829', who: 'Julia Pereyra', t: '07:38' },
                { icon: 'check', tone: 'success', text: 'Rondín T-3 completado', who: 'Diego Salvatierra', t: '07:24' },
                { icon: 'sos', tone: 'danger', text: 'Alerta S.O.S. enviada', who: 'Natalia Vera', t: '07:14' },
                { icon: 'check', tone: 'success', text: 'Cambio de turno firmado', who: 'Romina Suárez', t: '06:58' },
                { icon: 'clipboard', tone: 'warning', text: 'Cámara 3 sin señal · reportado', who: 'Sistema', t: '06:41' },
                { icon: 'users', tone: 'primary', text: 'Visitante registrado #VIS-3828', who: 'Esteban Quiroga', t: '06:12' },
              ].map((row, i) => {
                const Ic = row.icon === 'check' ? Icons.check : row.icon === 'users' ? Icons.users
                  : row.icon === 'sos' ? Icons.sos : row.icon === 'clipboard' ? Icons.clipboard : Icons.check;
                const palette = {
                  success: { bg: t.successDim, c: t.success },
                  primary: { bg: t.primaryDim, c: t.primary },
                  danger: { bg: t.dangerDim, c: t.danger },
                  warning: { bg: t.warningDim, c: t.warning },
                }[row.tone];
                return (
                  <div key={i} style={{
                    padding: '10px 16px',
                    borderTop: i ? `1px solid ${t.border}` : 'none',
                    display: 'flex', gap: 10, alignItems: 'center',
                  }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 7,
                      background: palette.bg, color: palette.c,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Ic size={13} strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, color: t.text, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.text}</div>
                      <div style={{ fontSize: 10.5, color: t.textMute }}>{row.who}</div>
                    </div>
                    <span style={{ fontSize: 10.5, fontFamily: 'IBM Plex Mono', color: t.textMute }}>{row.t}</span>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>

      {/* Bottom row: 3 secondary panels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        <Panel title="Rondines del día" subtitle="Tiempos por guardia"
          action={<Tabs items={[{ id: 'd', label: 'Día' }, { id: 'w', label: 'Semana' }]} value="d" onChange={() => {}} />}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { name: 'Martín R.', route: 'T-7', done: 4, total: 8, time: '54:12', current: true },
              { name: 'Julia P.', route: 'T-3', done: 8, total: 8, time: '01:12:08', completed: true },
              { name: 'Diego S.', route: 'T-1', done: 8, total: 8, time: '00:58:34', completed: true },
              { name: 'Esteban Q.', route: 'T-5', done: 2, total: 8, time: '22:11', current: true },
              { name: 'Romina S.', route: 'T-6', done: 0, total: 6, time: '—' },
            ].map(g => (
              <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar name={g.name} size={28} status={g.current || g.completed ? 'on' : undefined} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                    <span style={{ fontSize: 12.5, color: t.text, fontWeight: 500 }}>{g.name} · {g.route}</span>
                    <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, color: t.textMute }}>{g.done}/{g.total} · {g.time}</span>
                  </div>
                  <div style={{ height: 4, background: t.bg3, borderRadius: 999 }}>
                    <div style={{
                      height: '100%', width: `${(g.done / g.total) * 100}%`,
                      background: g.completed ? t.success : g.current ? t.primary : t.textDim,
                      borderRadius: 999,
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Visitantes por hora" subtitle="Hoy · 07:00–14:00"
          action={<Tag tone="primary" mono>48 TOTAL</Tag>}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 130, padding: '14px 0 8px' }}>
            {[2, 4, 8, 12, 9, 7, 6].map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: '100%', height: `${(v / 12) * 100}%`,
                  background: i === 3 ? t.primary : t.primaryDim,
                  borderRadius: 4,
                  position: 'relative',
                }}>
                  {i === 3 && (
                    <div style={{
                      position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                      fontFamily: 'IBM Plex Mono', fontSize: 11, color: t.text, fontWeight: 600,
                    }}>{v}</div>
                  )}
                </div>
                <span style={{ fontSize: 10.5, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>{7 + i}h</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Estado de sitios" subtitle="Cobertura actual"
          action={<WBtn size="sm">Ver mapa</WBtn>}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { name: 'Torre Norte', guards: 4, status: 'ok', cov: '100%' },
              { name: 'Torre Sur', guards: 3, status: 'ok', cov: '100%' },
              { name: 'Logística', guards: 2, status: 'warn', cov: '67%' },
              { name: 'Estacionamiento E1', guards: 2, status: 'ok', cov: '100%' },
              { name: 'Estacionamiento E2', guards: 1, status: 'crit', cov: '50%' },
            ].map(s => {
              const tone = s.status === 'ok' ? 'success' : s.status === 'warn' ? 'warning' : 'danger';
              return (
                <div key={s.name} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '8px 10px', borderRadius: 8,
                  background: t.bg2, border: `1px solid ${t.border}`,
                }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 7,
                    background: t.bg3, color: t.text2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icons.building size={14} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, color: t.text, fontWeight: 500 }}>{s.name}</div>
                    <div style={{ fontSize: 10.5, color: t.textMute }}>{s.guards} guardias asignados</div>
                  </div>
                  <Tag tone={tone} mono>{s.cov}</Tag>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

// =========================================================================
// VISITORS
// =========================================================================
function WebVisitors() {
  const t = useT();
  const tr = useTr();

  const rows = [
    { id: 'VIS-3829', name: 'Carolina Méndez', company: 'Logística Andes', plate: 'AC 482 LV', site: 'Torre Norte', guard: 'Julia Pereyra', in: '07:48', out: null, status: 'in' },
    { id: 'VIS-3828', name: 'Federico Allende', company: 'Mensajería 24', plate: 'AB 199 KK', site: 'Torre Norte', guard: 'Esteban Quiroga', in: '07:12', out: '07:34', status: 'out' },
    { id: 'VIS-3827', name: 'Mariana Ferreyra', company: 'Auditoría externa', plate: '—', site: 'Torre Sur', guard: 'Diego Salvatierra', in: '06:58', out: null, status: 'in' },
    { id: 'VIS-3826', name: 'Pablo Espinosa', company: 'Mantenimiento HVAC', plate: 'PE 022 TR', site: 'Logística', guard: 'Romina Suárez', in: '06:42', out: '08:12', status: 'out' },
    { id: 'VIS-3825', name: 'Lucía Bernal', company: 'Visita guiada', plate: '—', site: 'Torre Norte', guard: 'Martín Rodríguez', in: '06:30', out: '07:45', status: 'out' },
    { id: 'VIS-3824', name: 'Sergio Quintana', company: 'Proveedor café', plate: 'SQ 184 DR', site: 'Torre Norte', guard: 'Martín Rodríguez', in: '06:18', out: '06:54', status: 'out' },
    { id: 'VIS-3823', name: 'Andrea Folch', company: 'IT externo', plate: '—', site: 'Sala servidores', guard: 'Diego Salvatierra', in: '06:08', out: null, status: 'in' },
    { id: 'VIS-3822', name: 'Tomás Iglesias', company: 'Reparto', plate: 'TI 802 WS', site: 'Logística', guard: 'Romina Suárez', in: '05:54', out: '06:21', status: 'out' },
    { id: 'VIS-3821', name: 'Camila Robledo', company: 'Auditoría', plate: '—', site: 'Torre Sur', guard: 'Florencia Torres', in: '05:42', out: '07:32', status: 'out' },
  ];

  const [period, setPeriod] = React.useState('d');
  const [shift, setShift] = React.useState('all');

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Filters */}
      <Panel padded={false}>
        <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Tabs items={[
            { id: 'd', label: tr.today },
            { id: 'w', label: tr.week },
            { id: 'm', label: tr.month },
          ]} value={period} onChange={setPeriod} />

          <div style={{ height: 22, width: 1, background: t.border }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600 }}>{tr.shift}</span>
            <Tabs items={[
              { id: 'all', label: 'Todos' },
              { id: 'm', label: 'Mañana' },
              { id: 't', label: 'Tarde' },
              { id: 'n', label: 'Noche' },
            ]} value={shift} onChange={setShift} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600 }}>{tr.site}</span>
            <WBtn size="sm" variant="solid" iconRight={<Icons.chevronDown size={12} />}>Todos los sitios</WBtn>
          </div>

          <div style={{ flex: 1 }} />

          <WBtn size="sm" icon={<Icons.filter size={13} />}>{tr.filters} · 3</WBtn>
          <WBtn size="sm" variant="solid" icon={<Icons.pdf size={14} />}>{tr.exportPdf}</WBtn>
          <WBtn size="sm" variant="solid" icon={<Icons.excel size={14} />}>{tr.exportExcel}</WBtn>
          <WBtn size="sm" variant="primary" icon={<Icons.plus size={13} />}>Nueva entrada</WBtn>
        </div>
      </Panel>

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label="Total del día" value="48" icon={<Icons.users size={16} />} tone="primary" />
        <Kpi label="Dentro del sitio" value="9" sub="aún no salieron" icon={<Icons.building size={16} />} />
        <Kpi label="Promedio estadía" value="00:42" sub="hh:mm" icon={<Icons.clock size={16} />} />
        <Kpi label="Vehículos" value="22" sub="46% del total" icon={<Icons.car size={16} />} />
      </div>

      {/* Table */}
      <Panel title="Entradas del día" subtitle="48 registros · ordenado por hora desc."
        action={<WBtn size="sm" icon={<Icons.refresh size={13} />}>Actualizar</WBtn>}
        padded={false}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'IBM Plex Sans' }}>
          <thead>
            <tr style={{ background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
              {['', 'ID', 'Visitante', 'Empresa', 'Patente', 'Sitio', 'Guardia', 'Entrada', 'Salida', 'Estado', ''].map((h, i) => (
                <th key={i} style={{
                  textAlign: 'left', padding: '10px 14px',
                  fontSize: 10.5, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase',
                  color: t.textMute,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} style={{
                borderBottom: `1px solid ${t.border}`,
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.005)',
              }}>
                <td style={{ padding: '10px 14px', width: 56 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 8, overflow: 'hidden',
                    background: `repeating-linear-gradient(45deg, ${t.bg3}, ${t.bg3} 4px, ${t.bg4} 4px, ${t.bg4} 5px)`,
                    border: `1px solid ${t.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icons.user size={16} style={{ color: t.textMute }} />
                  </div>
                </td>
                <td style={{ padding: '10px 14px', fontFamily: 'IBM Plex Mono', fontSize: 11.5, color: t.textMute, letterSpacing: 0.2 }}>#{r.id}</td>
                <td style={{ padding: '10px 14px', fontSize: 13, color: t.text, fontWeight: 500 }}>{r.name}</td>
                <td style={{ padding: '10px 14px', fontSize: 12.5, color: t.text2 }}>{r.company}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, color: t.text2, fontFamily: 'IBM Plex Mono', letterSpacing: 0.3 }}>{r.plate}</td>
                <td style={{ padding: '10px 14px', fontSize: 12.5, color: t.text2 }}>{r.site}</td>
                <td style={{ padding: '10px 14px', fontSize: 12.5, color: t.text2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar name={r.guard} size={22} />
                    <span>{r.guard.split(' ')[0]} {r.guard.split(' ')[1]?.[0]}.</span>
                  </div>
                </td>
                <td style={{ padding: '10px 14px', fontFamily: 'IBM Plex Mono', fontSize: 12, color: t.text }}>{r.in}</td>
                <td style={{ padding: '10px 14px', fontFamily: 'IBM Plex Mono', fontSize: 12, color: r.out ? t.text : t.textDim }}>{r.out || '—'}</td>
                <td style={{ padding: '10px 14px' }}>
                  {r.status === 'in'
                    ? <Tag tone="primary" dot>Adentro</Tag>
                    : <Tag tone="success" dot>Salió</Tag>
                  }
                </td>
                <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                  <button style={{
                    width: 28, height: 28, borderRadius: 7, border: `1px solid ${t.border}`,
                    background: 'transparent', color: t.textMute, cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icons.more size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{
          padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderTop: `1px solid ${t.border}`,
        }}>
          <span style={{ fontSize: 12, color: t.textMute }}>Mostrando 1–9 de 48</span>
          <div style={{ display: 'flex', gap: 4 }}>
            <WBtn size="sm" variant="solid" disabled>‹</WBtn>
            {['1', '2', '3', '4', '5'].map(n => (
              <WBtn key={n} size="sm" variant={n === '1' ? 'primary' : 'solid'}>{n}</WBtn>
            ))}
            <WBtn size="sm" variant="solid">›</WBtn>
          </div>
        </div>
      </Panel>
    </div>
  );
}

// =========================================================================
// ROUNDS (rondines)
// =========================================================================
function WebRounds() {
  const t = useT();
  const tr = useTr();
  const [selected, setSelected] = React.useState('R-2089');

  const rounds = [
    { id: 'R-2089', guard: 'Martín Rodríguez', route: 'T-7 Torre Norte', start: '06:54', dur: '54:12', status: 'live', deviation: '+02:48' },
    { id: 'R-2088', guard: 'Julia Pereyra', route: 'T-3 Torre Norte', start: '06:00', dur: '01:12:08', status: 'ok', deviation: '+00:14' },
    { id: 'R-2087', guard: 'Diego Salvatierra', route: 'T-1 Acceso E1', start: '06:05', dur: '00:58:34', status: 'ok', deviation: '−01:22' },
    { id: 'R-2086', guard: 'Esteban Quiroga', route: 'T-5 Caseta', start: '07:26', dur: '22:11', status: 'live', deviation: '—' },
    { id: 'R-2085', guard: 'Florencia Torres', route: 'T-9 Torre Sur', start: '05:18', dur: '01:08:47', status: 'late', deviation: '+12:14' },
    { id: 'R-2084', guard: 'Bruno Cáceres', route: 'T-4 Perímetro', start: '04:55', dur: '01:02:09', status: 'ok', deviation: '+00:48' },
    { id: 'R-2083', guard: 'Romina Suárez', route: 'T-2 Sala servidores', start: '04:30', dur: '00:48:22', status: 'ok', deviation: '−00:38' },
  ];

  const sel = rounds.find(r => r.id === selected) || rounds[0];

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label="Rondines hoy" value="23" sub="de 32 programados" icon={<Icons.route size={16} />} tone="primary" />
        <Kpi label="Cumplimiento" value="92%" sub="puntos confirmados" icon={<Icons.check size={16} />} tone="success" />
        <Kpi label="Desvíos" value="3" sub="rutas con retraso" icon={<Icons.alert size={16} />} tone="warning" />
        <Kpi label="Tiempo prom." value="58:14" sub="por rondín" icon={<Icons.clock size={16} />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px minmax(0, 1fr)', gap: 14 }}>
        {/* Rondines list */}
        <Panel title="Historial de rondines" subtitle="Hoy · 23 registros"
          action={<WBtn size="sm" icon={<Icons.filter size={13} />}>Filtrar</WBtn>}
          padded={false}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {rounds.map((r, i) => {
              const active = r.id === selected;
              return (
                <button key={r.id} onClick={() => setSelected(r.id)} style={{
                  textAlign: 'left', width: '100%', border: 'none', cursor: 'pointer',
                  padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'flex-start',
                  background: active ? t.primaryDim : 'transparent',
                  borderTop: i ? `1px solid ${t.border}` : 'none',
                  borderLeft: `3px solid ${active ? t.primary : 'transparent'}`,
                }}>
                  <Avatar name={r.guard} size={32} status={r.status === 'live' ? 'on' : undefined} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{r.guard.split(' ')[0]} {r.guard.split(' ')[1]?.[0]}.</span>
                      <span style={{ fontSize: 10.5, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>#{r.id}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: t.textMute, marginTop: 2 }}>{r.route}</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
                      {r.status === 'live' && <Tag tone="primary" dot>EN VIVO</Tag>}
                      {r.status === 'ok' && <Tag tone="success">OK</Tag>}
                      {r.status === 'late' && <Tag tone="warning">Con retraso</Tag>}
                      <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, color: t.textMute }}>
                        {r.start} · {r.dur}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Detail */}
        <Panel title={`Rondín #${sel.id} · ${sel.route}`} subtitle={`${sel.guard} · iniciado ${sel.start} · duración ${sel.dur}`}
          action={
            <div style={{ display: 'flex', gap: 6 }}>
              {sel.status === 'live' && <Tag tone="primary" dot mono>EN VIVO</Tag>}
              <WBtn size="sm" variant="solid" icon={<Icons.pdf size={13} />}>Exportar</WBtn>
              <WBtn size="sm" variant="solid" icon={<Icons.chat size={13} />}>Contactar</WBtn>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <RouteDetailMap height={360} />

            {/* Checkpoint timeline */}
            <div>
              <WSectionTitle action={<span style={{ fontSize: 11, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>Δ {sel.deviation} vs. esperado</span>}>Tiempos por punto de control</WSectionTitle>
              <div style={{
                background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, overflow: 'hidden',
              }}>
                {[
                  { n: 1, name: 'Acceso peatonal', exp: '06:08', real: '06:08', delta: 0 },
                  { n: 2, name: 'Estacionamiento E1', exp: '06:20', real: '06:24', delta: 4 },
                  { n: 3, name: 'Sala servidores', exp: '06:35', real: '06:41', delta: 6 },
                  { n: 4, name: 'Pasillo norte 2P', exp: '06:50', real: '07:02', delta: 12, late: true },
                  { n: 5, name: 'Sala de máquinas', exp: '07:05', real: '—', delta: null, current: true },
                  { n: 6, name: 'Salida emergencia', exp: '07:18', real: '—', delta: null },
                  { n: 7, name: 'Estacionamiento E2', exp: '07:34', real: '—', delta: null },
                  { n: 8, name: 'Caseta principal', exp: '07:48', real: '—', delta: null },
                ].map((p, i) => (
                  <div key={p.n} style={{
                    display: 'grid', gridTemplateColumns: '40px 1fr 80px 80px 80px',
                    alignItems: 'center', gap: 12, padding: '10px 16px',
                    borderTop: i ? `1px solid ${t.border}` : 'none',
                    background: p.current ? t.primaryDim : 'transparent',
                  }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 999,
                      background: p.real !== '—' ? (p.late ? t.warning : t.success) : p.current ? t.primary : t.bg3,
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'IBM Plex Mono', fontSize: 11, fontWeight: 700,
                    }}>{p.real !== '—' ? <Icons.check size={13} strokeWidth={3} /> : p.n}</div>
                    <div style={{ fontSize: 12.5, color: t.text, fontWeight: 500 }}>{p.name}</div>
                    <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 11.5, color: t.textMute }}>{p.exp}</div>
                    <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 11.5, color: p.real !== '—' ? t.text : t.textDim }}>{p.real}</div>
                    <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 11.5, textAlign: 'right',
                      color: p.delta === null ? t.textDim : p.delta > 8 ? t.warning : p.delta > 0 ? t.text2 : t.success }}>
                      {p.delta === null ? '—' : p.delta === 0 ? 'on time' : `+${p.delta}m`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

Object.assign(window, { WebDashboard, WebVisitors, WebRounds });
