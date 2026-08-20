import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function GestorMedicos() {
  const navigate = useNavigate();

  // --- DATOS ENRIQUECIDOS ---
  const [medicos, setMedicos] = useState([
    { id: 1, nombre: 'Dra. Ana López', especialidad: 'Cardiología', turno: 'Mañana', estado: 'Activo', correo: 'ana.lopez@egcm.com', rating: 4.9, asistencia: '98%' },
    { id: 2, nombre: 'Dr. Carlos Ruiz', especialidad: 'Psiquiatría', turno: 'Tarde', estado: 'Inactivo', correo: 'carlos.ruiz@egcm.com', rating: 4.5, asistencia: '85%' },
    { id: 3, nombre: 'Dra. María Gómez', especialidad: 'Medicina General', turno: 'Jornada Continua', estado: 'Activo', correo: 'maria.gomez@egcm.com', rating: 4.8, asistencia: '95%' },
    { id: 4, nombre: 'Dr. Jorge Ramírez', especialidad: 'Radiología', turno: 'Mañana', estado: 'Activo', correo: 'jorge.ramirez@egcm.com', rating: 4.7, asistencia: '92%' },
    { id: 5, nombre: 'Dra. Sofía Castro', especialidad: 'Pediatría', turno: 'Tarde', estado: 'Vacaciones', correo: 'sofia.castro@egcm.com', rating: 5.0, asistencia: '100%' },
  ]);

  // --- ESTADOS PARA LOS FILTROS (La magia de la búsqueda) ---
  const [busqueda, setBusqueda] = useState('');
  const [filtroEspecialidad, setFiltroEspecialidad] = useState('Todas las especialidades');
  const [filtroEstado, setFiltroEstado] = useState('Estado: Todos');

  // --- LÓGICA DE FILTRADO EN TIEMPO REAL ---
  const medicosFiltrados = medicos.filter((medico) => {
    // 1. Filtro por texto (Nombre, correo o especialidad)
    const coincideBusqueda = 
      medico.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      medico.correo.toLowerCase().includes(busqueda.toLowerCase()) ||
      medico.especialidad.toLowerCase().includes(busqueda.toLowerCase());

    // 2. Filtro por Dropdown de Especialidad
    const coincideEspecialidad = filtroEspecialidad === 'Todas las especialidades' || medico.especialidad === filtroEspecialidad;

    // 3. Filtro por Dropdown de Estado
    let coincideEstado = true;
    if (filtroEstado === 'Activos') coincideEstado = medico.estado === 'Activo';
    if (filtroEstado === 'Inactivos') coincideEstado = medico.estado === 'Inactivo' || medico.estado === 'Vacaciones'; // Asumimos vacaciones como inactivo temporal

    return coincideBusqueda && coincideEspecialidad && coincideEstado;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* --- SIDEBAR (Menú Lateral) --- */}
      <aside style={{ 
        width: '260px', backgroundColor: '#0f172a', color: '#94a3b8', display: 'flex', flexDirection: 'column',
        position: 'fixed', height: '100vh', boxShadow: '4px 0 15px rgba(0,0,0,0.05)', zIndex: 100
      }}>
        <div style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <img src={logoColibri} alt="Logo EGCM" style={{ height: '35px', borderRadius: '8px' }} />
          <span style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: '900', letterSpacing: '-0.5px' }}>EGCM Admin</span>
        </div>

        <nav style={{ flex: 1, padding: '25px 15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            onClick={() => navigate('/admin-dashboard')}
            style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}
          >
            <span>📊</span> Panel de Métricas
          </button>
          
          <button style={{ backgroundColor: 'rgba(0, 196, 180, 0.15)', color: '#00c4b4', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>👨‍⚕️</span> Gestor de Médicos
          </button>

          <button style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>👥</span> Pacientes
          </button>

          <button style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>⚙️</span> Configuración EPS
          </button>
        </nav>

        {/* BOTÓN CERRAR SESIÓN REDISEÑADO (SaaS Premium) */}
        <div style={{ padding: '20px 15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button 
            onClick={() => navigate('/login')}
            style={{ 
              width: '100%', backgroundColor: '#1e293b', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.2)', 
              padding: '12px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', 
              fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s' 
            }}
            onMouseEnter={(e) => { 
              e.currentTarget.style.backgroundColor = '#ef4444'; 
              e.currentTarget.style.color = '#ffffff'; 
              e.currentTarget.style.borderColor = '#ef4444';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.4)';
            }}
            onMouseLeave={(e) => { 
              e.currentTarget.style.backgroundColor = '#1e293b'; 
              e.currentTarget.style.color = '#f87171'; 
              e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Ícono SVG en lugar de Emoji */}
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main style={{ marginLeft: '260px', flex: 1, padding: '40px 50px' }}>
        
        {/* Header de la Sección */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', color: '#0f172a', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Personal Médico 👨‍⚕️
            </h1>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
              Gestiona el directorio, horarios y rendimiento de los doctores.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              style={{ backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0', padding: '12px 20px', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.02)', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; }}
            >
              <span>📥</span> Exportar CSV
            </button>
            <button 
              style={{ background: 'linear-gradient(135deg, #00c4b4 0%, #008f82 100%)', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer', boxShadow: '0 8px 15px rgba(0, 143, 130, 0.25)', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 20px rgba(0, 143, 130, 0.35)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 15px rgba(0, 143, 130, 0.25)'; }}
            >
              <span>➕</span> Nuevo Médico
            </button>
          </div>
        </header>

        {/* --- CONTROLES DE LA TABLA (Conectados al Estado) --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', backgroundColor: '#ffffff', padding: '15px 20px', borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
          
          {/* Input de Búsqueda */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '400px' }}>
            <span style={{ fontSize: '1.2rem', color: '#94a3b8' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Buscar por nombre, especialidad o correo..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.95rem', color: '#334155', fontWeight: '500' }}
            />
          </div>

          {/* Selectores */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <select 
              value={filtroEspecialidad}
              onChange={(e) => setFiltroEspecialidad(e.target.value)}
              style={{ padding: '8px 15px', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', fontWeight: '600', outline: 'none', cursor: 'pointer' }}
            >
              <option>Todas las especialidades</option>
              <option>Cardiología</option>
              <option>Pediatría</option>
              <option>Medicina General</option>
              <option>Radiología</option>
              <option>Psiquiatría</option>
            </select>
            
            <select 
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{ padding: '8px 15px', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', fontWeight: '600', outline: 'none', cursor: 'pointer' }}
            >
              <option>Estado: Todos</option>
              <option>Activos</option>
              <option>Inactivos</option>
            </select>
          </div>
        </div>

        {/* --- DATA TABLE --- */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr', gap: '15px', padding: '20px 25px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            <div>Profesional Médico</div>
            <div>Especialidad & Turno</div>
            <div>Rendimiento</div>
            <div>Estado</div>
            <div style={{ textAlign: 'center' }}>Acciones</div>
          </div>

          {/* Renderizamos medicosFiltrados en lugar de la lista completa */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            
            {medicosFiltrados.length === 0 ? (
              <div style={{ padding: '50px', textAlign: 'center', color: '#94a3b8' }}>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📭</div>
                <h3 style={{ margin: 0, color: '#475569' }}>No se encontraron médicos</h3>
                <p>Prueba ajustando los filtros de búsqueda.</p>
              </div>
            ) : (
              medicosFiltrados.map((medico, index) => (
                <div key={medico.id} 
                  style={{ 
                    display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr', gap: '15px', padding: '18px 25px', 
                    borderBottom: index === medicosFiltrados.length - 1 ? 'none' : '1px solid #f1f5f9', 
                    alignItems: 'center', transition: 'all 0.2s ease', cursor: 'default'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.02)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  
                  {/* Profesional Médico */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #ccfbf1 0%, #e0f2fe 100%)', color: '#008f82', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.1rem', fontWeight: '800', border: '1px solid #99f6e4' }}>
                      {medico.nombre.split(' ')[1].charAt(0)}{medico.nombre.split(' ')[2]?.charAt(0) || ''}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontWeight: '800', color: '#0f172a', fontSize: '1rem' }}>{medico.nombre}</p>
                      <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>{medico.correo}</p>
                    </div>
                  </div>

                  {/* Especialidad & Turno */}
                  <div>
                    <p style={{ margin: 0, color: '#334155', fontWeight: '700', fontSize: '0.95rem' }}>{medico.especialidad}</p>
                    <p style={{ margin: '2px 0 0 0', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '600' }}>{medico.turno}</p>
                  </div>

                  {/* Rendimiento (Métricas) */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px' }}>
                      <span style={{ color: '#fbbf24', fontSize: '0.9rem' }}>★</span>
                      <span style={{ color: '#0f172a', fontWeight: '800', fontSize: '0.9rem' }}>{medico.rating}</span>
                    </div>
                    <div style={{ color: '#10b981', fontWeight: '700', fontSize: '0.85rem' }}>
                      {medico.asistencia} asistencia
                    </div>
                  </div>

                  {/* Estado */}
                  <div>
                    <span style={{ 
                      padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '800',
                      backgroundColor: medico.estado === 'Activo' ? '#dcfce7' : (medico.estado === 'Inactivo' ? '#f1f5f9' : '#fef3c7'),
                      color: medico.estado === 'Activo' ? '#166534' : (medico.estado === 'Inactivo' ? '#64748b' : '#d97706'),
                      border: `1px solid ${medico.estado === 'Activo' ? '#86efac' : (medico.estado === 'Inactivo' ? '#e2e8f0' : '#fde68a')}`
                    }}>
                      {medico.estado === 'Activo' ? '🟢 Activo' : (medico.estado === 'Inactivo' ? '⚪ Inactivo' : '🟡 Vacaciones')}
                    </span>
                  </div>

                  {/* Acciones */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    <button style={{ background: '#ffffff', border: '1px solid #e2e8f0', color: '#64748b', cursor: 'pointer', fontSize: '0.9rem', padding: '6px 10px', borderRadius: '8px', fontWeight: '700', transition: 'all 0.2s' }} onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'}} onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#64748b'}}>Ver Perfil</button>
                    <button style={{ background: '#ffffff', border: '1px solid #e2e8f0', color: '#64748b', cursor: 'pointer', fontSize: '0.9rem', padding: '6px', borderRadius: '8px', transition: 'all 0.2s' }} title="Más opciones" onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'}} onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#64748b'}}>⋮</button>
                  </div>

                </div>
              ))
            )}
          </div>
        </div>

      </main>
    </div>
  );
}

export default GestorMedicos;