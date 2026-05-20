// Patrulla — Web screens 2: Forms builder, S.O.S. alerts, Staff

// =========================================================================
// FORMS BUILDER (drag & drop)
// =========================================================================
function WebForms() {
  const t = useT();
  const [selected, setSelected] = React.useState('vis');

  const forms = [
    { id: 'vis', name: 'Registro de visitantes', fields: 6, assigned: 12, status: 'active', updated: '12 mayo' },
    { id: 'shf', name: 'Checklist cambio de turno', fields: 9, assigned: 12, status: 'active', updated: '08 mayo' },
    { id: 'inc', name: 'Reporte de incidente', fields: 7, assigned: 12, status: 'active', updated: '02 mayo' },
    { id: 'mnt', name: 'Mantenimiento preventivo', fields: 5, assigned: 4, status: 'draft', updated: '28 abril' },
    { id: 'enf', name: 'Encuesta fin de turno', fields: 4, assigned: 8, status: 'archived', updated: '14 marzo' },
  ];

  const fieldTypes = [
    { id: 'text', icon: <Icons.edit size={14} />, label: 'Texto corto' },
    { id: 'long', icon: <Icons.clipboard size={14} />, label: 'Texto largo' },
    { id: 'num', icon: <span style={{ fontFamily: 'IBM Plex Mono', fontWeight: 700, fontSize: 13 }}>#</span>, label: 'Número' },
    { id: 'date', icon: <Icons.calendar size={14} />, label: 'Fecha / hora' },
    { id: 'sel', icon: <Icons.chevronDown size={14} />, label: 'Selección' },
    { id: 'chk', icon: <Icons.checkSquare size={14} />, label: 'Checkbox' },
    { id: 'sig', icon: <Icons.signature size={14} />, label: 'Firma digital' },
    { id: 'pho', icon: <Icons.camera size={14} />, label: 'Foto' },
    { id: 'geo', icon: <Icons.pin size={14} />, label: 'Ubicación GPS' },
    { id: 'qr',  icon: <Icons.qr size={14} />, label: 'Código QR' },
  ];

  const [formFields, setFormFields] = React.useState([
    { id: 1, type: 'text', label: 'Nombre completo', required: true },
    { id: 2, type: 'text', label: 'Empresa / Organismo', required: false },
    { id: 3, type: 'text', label: 'Patente del vehículo', required: false, hint: 'Opcional · sin vehículo dejar vacío' },
    { id: 4, type: 'pho', label: 'Foto de identificación (DNI)', required: true },
    { id: 5, type: 'date', label: 'Hora de entrada', required: true, hint: 'Automática' },
    { id: 6, type: 'sig', label: 'Firma digital del visitante', required: true },
  ]);
  const [draggedOver, setDraggedOver] = React.useState(null);

  const removeField = (id) => setFormFields(fs => fs.filter(f => f.id !== id));

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px minmax(0, 1fr) 280px', gap: 14, minHeight: 720 }}>
        {/* Forms list */}
        <Panel title="Formularios" subtitle="5 plantillas"
          action={<WBtn size="sm" variant="primary" icon={<Icons.plus size={12} />}>Nuevo</WBtn>}
          padded={false}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {forms.map((f, i) => {
              const active = selected === f.id;
              return (
                <button key={f.id} onClick={() => setSelected(f.id)} style={{
                  textAlign: 'left', width: '100%', border: 'none', cursor: 'pointer',
                  padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6,
                  background: active ? t.primaryDim : 'transparent',
                  borderTop: i ? `1px solid ${t.border}` : 'none',
                  borderLeft: `3px solid ${active ? t.primary : 'transparent'}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icons.clipboard size={14} style={{ color: active ? t.primary : t.textMute }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: t.text, flex: 1 }}>{f.name}</span>
                    {f.status === 'active' && <Tag tone="success" style={{ fontSize: 9.5, height: 18, padding: '2px 6px' }}>Activo</Tag>}
                    {f.status === 'draft' && <Tag tone="warning" style={{ fontSize: 9.5, height: 18, padding: '2px 6px' }}>Borrador</Tag>}
                    {f.status === 'archived' && <Tag tone="outline" style={{ fontSize: 9.5, height: 18, padding: '2px 6px' }}>Archivado</Tag>}
                  </div>
                  <div style={{ fontSize: 11, color: t.textMute, fontFamily: 'IBM Plex Mono', display: 'flex', gap: 10 }}>
                    <span>{f.fields} campos</span>
                    <span>·</span>
                    <span>{f.assigned} guardias</span>
                    <span>·</span>
                    <span>{f.updated}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Builder canvas */}
        <Panel title="Registro de visitantes"
          subtitle="6 campos · arrastrá para reordenar o agregá nuevos desde la derecha"
          action={
            <div style={{ display: 'flex', gap: 6 }}>
              <WBtn size="sm" variant="solid" icon={<Icons.eye size={13} />}>Vista previa</WBtn>
              <WBtn size="sm" variant="primary" icon={<Icons.check size={13} />}>Publicar cambios</WBtn>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Form meta */}
            <div style={{
              padding: 14, borderRadius: 10,
              background: t.bg2, border: `1px solid ${t.border}`,
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 4 }}>Título del formulario</div>
                  <div style={{ fontSize: 14, color: t.text, fontWeight: 600 }}>Registro de visitantes</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: t.textMute, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 4 }}>Disparador</div>
                  <div style={{ fontSize: 13.5, color: t.text }}>Botón "Nuevo formulario" en Home</div>
                </div>
              </div>
            </div>

            {formFields.map((f, i) => {
              const ft = fieldTypes.find(x => x.id === f.type);
              return (
                <div key={f.id}
                  onDragOver={e => { e.preventDefault(); setDraggedOver(i); }}
                  onDragLeave={() => setDraggedOver(null)}
                  style={{
                    padding: '12px 14px', borderRadius: 10,
                    background: t.bg2,
                    border: `1px solid ${draggedOver === i ? t.primary : t.border}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                  <span style={{ color: t.textMute, cursor: 'grab', display: 'flex' }}>
                    <Icons.drag size={16} />
                  </span>
                  <div style={{
                    width: 30, height: 30, borderRadius: 7,
                    background: t.primaryDim, color: t.primary,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{ft.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{f.label}</span>
                      {f.required && <Tag tone="danger" style={{ fontSize: 9.5, height: 18, padding: '2px 6px' }}>Requerido</Tag>}
                    </div>
                    <div style={{ fontSize: 11, color: t.textMute, marginTop: 2 }}>
                      {ft.label}{f.hint ? ` · ${f.hint}` : ''}
                    </div>
                  </div>
                  <button style={{
                    width: 28, height: 28, borderRadius: 7, border: `1px solid ${t.border}`,
                    background: 'transparent', color: t.textMute, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icons.edit size={13} />
                  </button>
                  <button onClick={() => removeField(f.id)} style={{
                    width: 28, height: 28, borderRadius: 7, border: `1px solid ${t.border}`,
                    background: 'transparent', color: t.textMute, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icons.trash size={13} />
                  </button>
                </div>
              );
            })}

            <div style={{
              padding: 16, borderRadius: 10, border: `1.5px dashed ${t.borderStrong}`,
              color: t.textMute, fontSize: 12.5, textAlign: 'center',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              minHeight: 56,
            }}>
              <Icons.plus size={14} />
              Soltá un tipo de campo aquí
            </div>
          </div>
        </Panel>

        {/* Right panel: field types + assignment */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Panel title="Tipos de campo" subtitle="Arrastrá al canvas">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {fieldTypes.map(ft => (
                <div key={ft.id} draggable style={{
                  padding: '8px 10px', borderRadius: 8,
                  background: t.bg2, border: `1px solid ${t.border}`,
                  display: 'flex', alignItems: 'center', gap: 8,
                  cursor: 'grab', userSelect: 'none',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 5,
                    background: t.bg3, color: t.text2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{ft.icon}</div>
                  <span style={{ fontSize: 11.5, color: t.text, fontWeight: 500 }}>{ft.label}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Asignación" subtitle="¿Quién puede usar este formulario?">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Todos los guardias', count: 12, checked: true },
                { label: 'Solo turno mañana', count: 6, checked: false },
                { label: 'Solo turno tarde', count: 4, checked: false },
                { label: 'Solo turno noche', count: 2, checked: false },
                { label: 'Supervisores', count: 3, checked: true },
              ].map((opt) => (
                <label key={opt.label} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 10px', borderRadius: 8,
                  background: opt.checked ? t.primaryDim : t.bg2,
                  border: `1px solid ${opt.checked ? t.primary : t.border}`,
                  cursor: 'pointer',
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 5,
                    background: opt.checked ? t.primary : 'transparent',
                    border: `1.5px solid ${opt.checked ? t.primary : t.borderStrong}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {opt.checked && <Icons.check size={12} strokeWidth={3} style={{ color: '#fff' }} />}
                  </div>
                  <span style={{ flex: 1, fontSize: 12.5, color: t.text, fontWeight: 500 }}>{opt.label}</span>
                  <span style={{ fontSize: 11, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>{opt.count}</span>
                </label>
              ))}
            </div>
            <WBtn size="sm" full variant="solid" icon={<Icons.users size={13} />} style={{ marginTop: 10 }}>
              Seleccionar individuales
            </WBtn>
          </Panel>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// S.O.S. ALERTS
// =========================================================================
function WebSOS() {
  const t = useT();
  const [active, setActive] = React.useState('SOS-0429');

  const alerts = [
    { id: 'SOS-0429', guard: 'Natalia Vera', site: 'Estacionamiento E2', t: '07:46:08', ago: '02:14', status: 'pending', priority: 'high' },
    { id: 'SOS-0428', guard: 'Bruno Cáceres', site: 'Salida emergencia · Torre Norte', t: '07:34:12', ago: '14:08', status: 'attending', priority: 'medium' },
    { id: 'SOS-0427', guard: 'Florencia Torres', site: 'Torre Sur · Piso 4', t: '06:18:33', ago: '01:31:48', status: 'resolved', priority: 'low', closedBy: 'L. Acosta', resolution: 'Falsa alarma · botón presionado por error' },
    { id: 'SOS-0426', guard: 'Diego Salvatierra', site: 'Acceso E1', t: 'ayer 22:14', ago: '09h', status: 'resolved', priority: 'high', closedBy: 'R. Méndez', resolution: 'Intento de ingreso no autorizado · policía notificada' },
    { id: 'SOS-0425', guard: 'Romina Suárez', site: 'Sala servidores', t: 'ayer 19:42', ago: '12h', status: 'resolved', priority: 'medium', closedBy: 'L. Acosta', resolution: 'Persona desorientada · acompañada a salida' },
  ];

  const sel = alerts.find(a => a.id === active) || alerts[0];
  const toneMap = { pending: 'danger', attending: 'warning', resolved: 'success' };
  const labelMap = { pending: 'Pendiente', attending: 'Atendiendo', resolved: 'Resuelta' };

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label="Alertas activas" value="2" sub="requiere atención" icon={<Icons.sos size={16} />} tone="danger" />
        <Kpi label="Tiempo prom. respuesta" value="01:48" sub="hoy · objetivo: 02:00" icon={<Icons.clock size={16} />} tone="success" />
        <Kpi label="Total mes" value="34" sub="−18% vs mes anterior" icon={<Icons.alert size={16} />} delta={{ tone: 'up', value: '−18%', note: 'mejor que ayer' }} />
        <Kpi label="Falsas alarmas" value="6" sub="18% del total" icon={<Icons.refresh size={16} />} tone="warning" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px minmax(0, 1fr)', gap: 14 }}>
        <Panel title="Alertas" subtitle={`${alerts.length} · 2 activas, 3 resueltas`}
          action={<Tabs items={[{ id: 'a', label: 'Activas' }, { id: 'h', label: 'Historial' }]} value="a" onChange={() => {}} />}
          padded={false}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {alerts.map((a, i) => {
              const isActive = active === a.id;
              const tone = toneMap[a.status];
              return (
                <button key={a.id} onClick={() => setActive(a.id)} style={{
                  textAlign: 'left', width: '100%', border: 'none', cursor: 'pointer',
                  padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'flex-start',
                  background: isActive ? t.primaryDim : a.status === 'pending' ? 'rgba(239,68,68,0.03)' : 'transparent',
                  borderTop: i ? `1px solid ${t.border}` : 'none',
                  borderLeft: `3px solid ${isActive ? t.primary : 'transparent'}`,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: a.status === 'pending' ? t.danger : a.status === 'attending' ? t.warning : t.bg3,
                    color: a.status === 'resolved' ? t.textMute : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    boxShadow: a.status === 'pending' ? `0 0 0 4px ${t.dangerDim}` : 'none',
                  }}>
                    <Icons.sos size={16} strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{a.guard.split(' ')[0]} {a.guard.split(' ')[1]?.[0]}.</span>
                      <span style={{ fontSize: 10.5, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>#{a.id}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: t.textMute, marginTop: 2 }}>{a.site}</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
                      <Tag tone={tone} dot={a.status !== 'resolved'}>{labelMap[a.status]}</Tag>
                      <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, color: t.textMute }}>{a.ago}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Alert detail */}
        <Panel
          title={`${sel.id} · ${sel.guard}`}
          subtitle={`${sel.site} · iniciada ${sel.t}`}
          action={
            <div style={{ display: 'flex', gap: 6 }}>
              <Tag tone={toneMap[sel.status]} dot={sel.status !== 'resolved'} mono>
                {labelMap[sel.status].toUpperCase()}
              </Tag>
              <Tag tone="outline" mono>{sel.priority === 'high' ? 'PRIORIDAD ALTA' : sel.priority === 'medium' ? 'PRIORIDAD MEDIA' : 'PRIORIDAD BAJA'}</Tag>
            </div>
          }
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
            {/* Left col: map + timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                position: 'relative', height: 280, borderRadius: 12, overflow: 'hidden',
                background: t.bg2, border: `1px solid ${t.border}`,
              }}>
                <svg viewBox="0 0 600 280" preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <defs>
                    <linearGradient id="sosBg" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="#0F1A30" />
                      <stop offset="100%" stopColor="#070C18" />
                    </linearGradient>
                  </defs>
                  <rect width="600" height="280" fill="url(#sosBg)" />
                  {/* Buildings */}
                  {[
                    [30, 30, 120, 90], [180, 50, 100, 70], [310, 30, 80, 100], [420, 50, 140, 70],
                    [30, 160, 100, 90], [160, 170, 120, 80], [310, 180, 90, 70], [420, 170, 140, 80],
                  ].map(([x, y, w, h], i) => (
                    <rect key={i} x={x} y={y} width={w} height={h} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" rx="2" />
                  ))}
                  <g stroke="rgba(255,255,255,0.04)" strokeWidth="12">
                    <path d="M0 140 L600 140" />
                    <path d="M300 0 L300 280" />
                  </g>
                  {/* SOS marker */}
                  <circle cx="375" cy="215" r="50" fill="rgba(239,68,68,0.15)">
                    <animate attributeName="r" values="30;55;30" dur="1.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0;0.6" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="375" cy="215" r="22" fill="rgba(239,68,68,0.25)" />
                  <circle cx="375" cy="215" r="14" fill="#EF4444" stroke="#fff" strokeWidth="3" />
                  <text x="375" y="219" textAnchor="middle" style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, fill: '#fff', fontWeight: 700 }}>04</text>

                  {/* Closest guard */}
                  <circle cx="230" cy="155" r="11" fill="#0EA5E9" stroke="#fff" strokeWidth="2.5" />
                  <text x="230" y="159" textAnchor="middle" style={{ fontFamily: 'IBM Plex Mono', fontSize: 9, fill: '#fff', fontWeight: 700 }}>02</text>

                  {/* Path between */}
                  <path d="M 230 155 L 290 170 L 320 200 L 375 215"
                    stroke="rgba(14,165,233,0.6)" strokeWidth="2" fill="none" strokeDasharray="5 5" />
                </svg>
                <div style={{
                  position: 'absolute', top: 14, left: 14,
                  padding: '8px 12px', borderRadius: 9,
                  background: 'rgba(127,29,29,0.85)', backdropFilter: 'blur(8px)',
                  border: `1px solid rgba(239,68,68,0.4)`,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: '#EF4444', animation: 'patPulseW 1s ease-in-out infinite' }} />
                  <span style={{ fontSize: 11, color: '#fff', fontFamily: 'IBM Plex Mono', fontWeight: 600, letterSpacing: 0.4 }}>UBICACIÓN EN VIVO · ±3M</span>
                </div>
                <div style={{
                  position: 'absolute', bottom: 14, left: 14, right: 14,
                  display: 'flex', justifyContent: 'space-between', gap: 8,
                }}>
                  <Tag tone="primary" dot>Guardia más cercano · Julia P. · 280m</Tag>
                  <Tag tone="outline" mono style={{ background: 'rgba(7,11,20,0.85)' }}>−34.5840, −58.4173</Tag>
                </div>
              </div>

              <div>
                <WSectionTitle>Línea de tiempo</WSectionTitle>
                <div style={{
                  background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: '8px 0',
                }}>
                  {[
                    { t: '07:46:08', e: 'Alerta enviada · GPS adjunto', who: 'Natalia Vera', done: true },
                    { t: '07:46:11', e: 'Supervisor notificado', who: 'L. Acosta', done: true },
                    { t: '07:46:34', e: 'Guardia más cercano asignado', who: 'Julia Pereyra (280m)', done: true },
                    { t: '07:47:02', e: 'Comunicación por radio confirmada', who: 'Julia Pereyra', done: true },
                    { t: '—', e: 'Atención en sitio', who: 'pendiente', done: false },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px' }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: 999,
                        background: row.done ? t.success : 'transparent',
                        border: row.done ? 'none' : `1.5px dashed ${t.borderStrong}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        {row.done && <Icons.check size={12} strokeWidth={3} style={{ color: '#fff' }} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12.5, color: row.done ? t.text : t.textMute, fontWeight: 500 }}>{row.e}</div>
                        <div style={{ fontSize: 10.5, color: t.textMute }}>{row.who}</div>
                      </div>
                      <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, color: t.textMute }}>{row.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right col: actions + info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                background: t.dangerDim, border: `1px solid ${t.danger}`, borderRadius: 12, padding: 14,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Icons.zap size={16} style={{ color: t.danger }} />
                  <span style={{ fontSize: 11, color: t.danger, fontFamily: 'IBM Plex Mono', fontWeight: 700, letterSpacing: 0.5 }}>ACCIONES INMEDIATAS</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <WBtn variant="primary" full icon={<Icons.chat size={14} />}>Iniciar chat con guardia</WBtn>
                  <WBtn variant="solid" full icon={<Icons.users size={14} />}>Asignar a Julia Pereyra (más cercana)</WBtn>
                  <WBtn variant="solid" full icon={<Icons.alert size={14} />}>Llamar a la policía (911)</WBtn>
                  <WBtn variant="solid" full icon={<Icons.check size={14} />}>Marcar como falsa alarma</WBtn>
                </div>
              </div>

              <div>
                <WSectionTitle>Detalles del guardia</WSectionTitle>
                <div style={{
                  background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: 14,
                  display: 'flex', flexDirection: 'column', gap: 10,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name="Natalia Vera" size={40} status="sos" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: t.text }}>Natalia Vera</div>
                      <div style={{ fontSize: 11, color: t.textMute, fontFamily: 'IBM Plex Mono' }}>ID · G-04 · 4 años</div>
                    </div>
                    <WBtn size="sm" icon={<Icons.user size={12} />}>Ficha</WBtn>
                  </div>
                  {[
                    ['Turno', '06:00 → 14:00'],
                    ['Sitio asignado', 'Estacionamiento E2'],
                    ['Rondín actual', 'T-8 · 5/8 puntos'],
                    ['Última actividad', 'Punto 5 · 07:42'],
                    ['Dispositivo', 'PT-04488 · batería 78%'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                      <span style={{ color: t.textMute }}>{k}</span>
                      <span style={{ color: t.text, fontWeight: 500, fontFamily: k === 'Dispositivo' || k.includes('Última') ? 'IBM Plex Mono' : undefined }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

// =========================================================================
// STAFF (Personal)
// =========================================================================
function WebStaff() {
  const t = useT();

  const staff = [
    { id: 'G-01', name: 'Martín Rodríguez', role: 'Guardia · senior',  shift: '06:00 → 14:00', site: 'Torre Norte', status: 'on', phone: '+54 11 5828 1932', tenure: '5 años' },
    { id: 'G-02', name: 'Julia Pereyra',    role: 'Guardia',           shift: '06:00 → 14:00', site: 'Torre Norte', status: 'on', phone: '+54 11 6021 4488', tenure: '2 años' },
    { id: 'G-03', name: 'Diego Salvatierra',role: 'Guardia · senior',  shift: '06:00 → 14:00', site: 'Acceso E1',   status: 'on', phone: '+54 11 5912 7733', tenure: '7 años' },
    { id: 'G-04', name: 'Natalia Vera',     role: 'Guardia',           shift: '06:00 → 14:00', site: 'Estacionamiento E2', status: 'sos', phone: '+54 11 6118 2914', tenure: '4 años' },
    { id: 'G-05', name: 'Esteban Quiroga',  role: 'Guardia',           shift: '06:00 → 14:00', site: 'Caseta principal',   status: 'on', phone: '+54 11 5719 4422', tenure: '1 año' },
    { id: 'G-06', name: 'Romina Suárez',    role: 'Guardia',           shift: '06:00 → 14:00', site: 'Sala servidores',    status: 'on', phone: '+54 11 5044 1093', tenure: '3 años' },
    { id: 'G-07', name: 'Bruno Cáceres',    role: 'Guardia',           shift: '14:00 → 22:00', site: 'Salida emergencia',  status: 'off', phone: '+54 11 6212 7708', tenure: '2 años' },
    { id: 'G-08', name: 'Florencia Torres', role: 'Guardia',           shift: '14:00 → 22:00', site: 'Torre Sur',          status: 'off', phone: '+54 11 5891 3318', tenure: '6 años' },
    { id: 'G-09', name: 'Lucía Acosta',     role: 'Supervisora',       shift: '06:00 → 18:00', site: 'Centro de control',  status: 'on', phone: '+54 11 5009 1100', tenure: '8 años' },
    { id: 'G-10', name: 'Roberto Méndez',   role: 'Supervisor',        shift: '18:00 → 06:00', site: 'Centro de control',  status: 'off', phone: '+54 11 6314 9921', tenure: '11 años' },
    { id: 'G-11', name: 'Sebastián Lira',   role: 'Guardia',           shift: '22:00 → 06:00', site: 'Perímetro',          status: 'off', phone: '+54 11 5821 0084', tenure: '1 año', leave: true },
    { id: 'G-12', name: 'Mariana Cuellar',  role: 'Guardia',           shift: '22:00 → 06:00', site: 'Torre Norte',        status: 'off', phone: '+54 11 5408 2017', tenure: '3 años' },
  ];

  const [filter, setFilter] = React.useState('all');

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label="Personal total" value="12" sub="2 supervisores · 10 guardias" icon={<Icons.users size={16} />} />
        <Kpi label="En turno ahora" value="7" sub="58% del personal" icon={<Icons.shieldCheck size={16} />} tone="primary" />
        <Kpi label="Próximo cambio" value="14:00" sub="en 6:12 hs" icon={<Icons.clock size={16} />} />
        <Kpi label="Ausentismo mes" value="3.2%" sub="−1.1% vs anterior" icon={<Icons.alert size={16} />} tone="success" />
      </div>

      <Panel title="Gestión de personal"
        subtitle={`${staff.length} integrantes · ${staff.filter(s => s.status === 'on').length} activos`}
        action={
          <div style={{ display: 'flex', gap: 6 }}>
            <Tabs items={[
              { id: 'all', label: 'Todos' },
              { id: 'on', label: 'En turno' },
              { id: 'sup', label: 'Supervisores' },
            ]} value={filter} onChange={setFilter} />
            <WBtn size="sm" variant="solid" icon={<Icons.excel size={13} />}>Exportar</WBtn>
            <WBtn size="sm" variant="primary" icon={<Icons.plus size={13} />}>Nuevo guardia</WBtn>
          </div>
        }
        padded={false}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'IBM Plex Sans' }}>
          <thead>
            <tr style={{ background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
              {['', 'ID', 'Nombre', 'Rol', 'Turno', 'Sitio asignado', 'Contacto', 'Antigüedad', 'Estado', ''].map((h, i) => (
                <th key={i} style={{
                  textAlign: 'left', padding: '10px 14px',
                  fontSize: 10.5, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase',
                  color: t.textMute,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((s, i) => (
              <tr key={s.id} style={{
                borderBottom: `1px solid ${t.border}`,
              }}>
                <td style={{ padding: '10px 14px', width: 50 }}>
                  <Avatar name={s.name} size={34} status={s.status === 'on' ? 'on' : s.status === 'sos' ? 'sos' : 'off'} />
                </td>
                <td style={{ padding: '10px 14px', fontFamily: 'IBM Plex Mono', fontSize: 11.5, color: t.textMute, letterSpacing: 0.2 }}>{s.id}</td>
                <td style={{ padding: '10px 14px', fontSize: 13, color: t.text, fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: '10px 14px', fontSize: 12.5, color: t.text2 }}>{s.role}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, color: t.text2, fontFamily: 'IBM Plex Mono', letterSpacing: 0.2 }}>{s.shift}</td>
                <td style={{ padding: '10px 14px', fontSize: 12.5, color: t.text2 }}>{s.site}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, color: t.textMute, fontFamily: 'IBM Plex Mono', letterSpacing: 0.2 }}>{s.phone}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, color: t.text2 }}>{s.tenure}</td>
                <td style={{ padding: '10px 14px' }}>
                  {s.status === 'sos' && <Tag tone="danger" dot>S.O.S.</Tag>}
                  {s.status === 'on' && <Tag tone="success" dot>En turno</Tag>}
                  {s.status === 'off' && !s.leave && <Tag tone="outline">Fuera de turno</Tag>}
                  {s.leave && <Tag tone="warning">De licencia</Tag>}
                </td>
                <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                    <button style={{
                      width: 28, height: 28, borderRadius: 7, border: `1px solid ${t.border}`,
                      background: 'transparent', color: t.textMute, cursor: 'pointer',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icons.chat size={13} />
                    </button>
                    <button style={{
                      width: 28, height: 28, borderRadius: 7, border: `1px solid ${t.border}`,
                      background: 'transparent', color: t.textMute, cursor: 'pointer',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icons.more size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

Object.assign(window, { WebForms, WebSOS, WebStaff });
