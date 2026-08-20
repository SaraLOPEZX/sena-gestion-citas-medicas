import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function Pacientes() {
  const navigate = useNavigate();

  // --- DATOS DE PACIENTES (Mock Data) ---
  const [pacientes, setPacientes] = useState([
    { id: 1, nombre: 'Valentina Restrepo', documento: 'CC. 1000293847', correo: 'vale.res@gmail.com', telefono: '+57 300 123 4567', ultimaCita: 'Hoy, 10:20 AM', estado: 'Activo' },
    { id: 2, nombre: 'Mateo Giraldo', documento: 'CC. 1152938475', correo: 'mateog@hotmail.com', telefono: '+57 312 987 6543', ultimaCita: 'Sin citas recientes', estado: 'Inactivo' },
    { id: 3, nombre: 'Sara Jaramillo', documento: 'CC. 1039485721', correo: 'sari.jara@gmail.com', telefono: '+57 301 555 8899', ultimaCita: '12 May 2026', estado: 'Activo' },
    { id: 4, nombre: 'Roberto Castañeda', documento: 'CE. 948573', correo: 'roberto.casta@empresa.com', telefono: '+57 315 444 3322', ultimaCita: '02 Abr 2026', estado: 'Suspendido' },
    { id: 5, nombre: 'Camila Londoño', documento: 'TI. 1098273645', correo: 'flia.londono@gmail.com', telefono: '+57 310 111 2233', ultimaCita: 'Mañana, 08:00 AM', estado: 'Activo' },
  ]);

  // --- ESTADOS PARA FILTROS ---
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todos');

  // --- LÓGICA DE FILTRADO ---
  const pacientesFiltrados = pacientes.filter((paciente) => {
    const coincideBusqueda = 
      paciente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      paciente.documento.toLowerCase().includes(busqueda.toLowerCase()) ||
      paciente.correo.toLowerCase().includes(busqueda.toLowerCase());

    const coincideEstado = filtroEstado === 'Todos' || paciente.estado === filtroEstado;

    return coincideBusqueda && coincideEstado;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* --- SIDEBAR --- */}
      <aside style={{ 
        width: '260px', backgroundColor: '#0f172a', color: '#94a3b8', display: 'flex', flexDirection: 'column',
        position: 'fixed', height: '100vh', boxShadow: '4px 0 15px rgba(0,0,0,0.05)', zIndex: 100
      }}>
        <div style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <img src={logoColibri} alt="Logo EGCM" style={{ height: '35px', borderRadius: '8px' }} />
          <span style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: '900', letterSpacing: '-0.5px' }}>EGCM Admin</span>
        </div>

        <nav style={{ flex: 1, padding: '25px 15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button onClick={() => navigate('/admin-dashboard')} style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}>
            <span>📊</span> Panel de Métricas
          </button>
          
          <button onClick={() => navigate('/gestor-medicos')} style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}>
            <span>👨‍⚕️</span> Gestor de Médicos
          </button>

          {/* PACIENTES AHORA ES EL ACTIVO */}
          <button style={{ backgroundColor: 'rgba(0, 196, 180, 0.15)', color: '#00c4b4', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>👥</span> Pacientes
          </button>

          <button onClick={() => navigate('/configuracion')} style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}>
            <span>⚙️</span> Configuración EPS
          </button>
        </nav>

        <div style={{ padding: '20px 15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button onClick={() => navigate('/login')} style={{ width: '100%', backgroundColor: '#1e293b', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.2)', padding: '12px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ef4444'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1e293b'; e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.2)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main style={{ marginLeft: '260px', flex: 1, padding: '40px 50px' }}>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', color: '#0f172a', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Directorio de Pacientes 👥
            </h1>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
              Gestiona los usuarios registrados y su historial clínico.
            </p>
          </div>

        <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              onClick={() => alert('📥 Generando reporte_pacientes.csv...')}
              style={{ backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0', padding: '12px 20px', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.02)', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }} 
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }} 
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; }}
            >
              <span>📥</span> Exportar a Excel
            </button>
            
            <button 
              onClick={() => alert('Abrir modal para Registrar Nuevo Paciente 🏥')}
              style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer', boxShadow: '0 8px 15px rgba(15, 23, 42, 0.2)', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }} 
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 20px rgba(15, 23, 42, 0.3)'; }} 
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 15px rgba(15, 23, 42, 0.2)'; }}
            >
              <span>➕</span> Registrar Paciente
            </button>
          </div>
        </header>

        {/* --- CONTROLES DE BÚSQUEDA --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', backgroundColor: '#ffffff', padding: '15px 20px', borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '450px' }}>
            <span style={{ fontSize: '1.2rem', color: '#94a3b8' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Buscar por cédula, nombre o correo..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.95rem', color: '#334155', fontWeight: '500' }}
            />
          </div>
          <select 
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={{ padding: '8px 15px', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', fontWeight: '600', outline: 'none', cursor: 'pointer' }}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Activo">Solo Activos</option>
            <option value="Inactivo">Inactivos</option>
            <option value="Suspendido">Suspendidos</option>
          </select>
        </div>

        {/* --- DATA TABLE --- */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr', gap: '15px', padding: '20px 25px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            <div>Información del Paciente</div>
            <div>Datos de Contacto</div>
            <div>Actividad Reciente</div>
            <div>Estado</div>
            <div style={{ textAlign: 'center' }}>Historial</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {pacientesFiltrados.length === 0 ? (
              <div style={{ padding: '50px', textAlign: 'center', color: '#94a3b8' }}>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📭</div>
                <h3 style={{ margin: 0, color: '#475569' }}>No se encontraron pacientes</h3>
                <p>Intenta buscar con otro número de documento o nombre.</p>
              </div>
            ) : (
              pacientesFiltrados.map((paciente, index) => (
                <div key={paciente.id} 
                  style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr', gap: '15px', padding: '18px 25px', borderBottom: index === pacientesFiltrados.length - 1 ? 'none' : '1px solid #f1f5f9', alignItems: 'center', transition: 'all 0.2s ease' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  
                  {/* Paciente */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#f1f5f9', color: '#475569', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1rem', fontWeight: '800', border: '1px solid #e2e8f0' }}>
                      {paciente.nombre.split(' ')[0].charAt(0)}{paciente.nombre.split(' ')[1]?.charAt(0)}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontWeight: '800', color: '#0f172a', fontSize: '1rem' }}>{paciente.nombre}</p>
                      <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem', fontWeight: '600' }}>{paciente.documento}</p>
                    </div>
                  </div>

                  {/* Contacto */}
                  <div>
                    <p style={{ margin: 0, color: '#334155', fontWeight: '600', fontSize: '0.9rem' }}>{paciente.correo}</p>
                    <p style={{ margin: '2px 0 0 0', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500' }}>{paciente.telefono}</p>
                  </div>

                  {/* Actividad */}
                  <div>
                    <span style={{ 
                      display: 'inline-block', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700',
                      backgroundColor: paciente.ultimaCita.includes('Hoy') || paciente.ultimaCita.includes('Mañana') ? '#e0f2fe' : '#f1f5f9',
                      color: paciente.ultimaCita.includes('Hoy') || paciente.ultimaCita.includes('Mañana') ? '#0284c7' : '#64748b'
                    }}>
                      🕒 {paciente.ultimaCita}
                    </span>
                  </div>

                  {/* Estado */}
                  <div>
                    <span style={{ 
                      padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '800',
                      backgroundColor: paciente.estado === 'Activo' ? '#dcfce7' : (paciente.estado === 'Suspendido' ? '#fee2e2' : '#f1f5f9'),
                      color: paciente.estado === 'Activo' ? '#166534' : (paciente.estado === 'Suspendido' ? '#9f1239' : '#64748b')
                    }}>
                      {paciente.estado}
                    </span>
                  </div>

                  {/* Acciones */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    <button style={{ background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', cursor: 'pointer', fontSize: '0.85rem', padding: '6px 12px', borderRadius: '8px', fontWeight: '700', transition: 'all 0.2s' }} onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#f1f5f9'}} onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = '#ffffff'}}>
                      Ver Ficha
                    </button>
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

export default Pacientes;