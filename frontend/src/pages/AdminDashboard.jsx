import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function AdminDashboard() {
  const navigate = useNavigate();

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
          <button style={{ backgroundColor: 'rgba(0, 196, 180, 0.15)', color: '#00c4b4', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>📊</span> Panel de Métricas
          </button>
          <button 
            onClick={() => navigate('/gestor-medicos')}
            style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}
          >
            <span>👨‍⚕️</span> Gestor de Médicos
          </button>
          <button style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>👥</span> Pacientes
          </button>
          <button style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>⚙️</span> Configuración EPS
          </button>
        </nav>

        <div style={{ padding: '20px 15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button 
            onClick={() => navigate('/')}
            style={{ width: '100%', backgroundColor: 'transparent', color: '#ef4444', border: 'none', padding: '12px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>🚪</span> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main style={{ marginLeft: '260px', flex: 1, padding: '40px 50px' }}>
        
        {/* Header del Dashboard */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', color: '#0f172a', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Resumen Operativo 📈
            </h1>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
              Métricas en tiempo real de la operación médica.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontWeight: '800', color: '#0f172a' }}>Tomás Ríos</p>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>Admin Global</p>
            </div>
            <div style={{ width: '50px', height: '50px', backgroundColor: '#0f172a', borderRadius: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontWeight: '800', fontSize: '1.2rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
              TR
            </div>
          </div>
        </header>

        {/* 1. TARJETAS DE MÉTRICAS PRINCIPALES (KPIs Profesionales) */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          
          <div style={{ backgroundColor: '#ffffff', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <span style={{ color: '#64748b', fontWeight: '700', fontSize: '0.9rem', textTransform: 'uppercase' }}>Citas Programadas (Hoy)</span>
              <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '8px', borderRadius: '10px', fontSize: '1.2rem' }}>📅</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '2.5rem', color: '#0f172a', fontWeight: '900' }}>342</h2>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#10b981', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span>↑</span> 8% vs Ayer
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <span style={{ color: '#64748b', fontWeight: '700', fontSize: '0.9rem', textTransform: 'uppercase' }}>Tasa de Asistencia</span>
              <span style={{ background: '#dcfce7', color: '#166534', padding: '8px', borderRadius: '10px', fontSize: '1.2rem' }}>✅</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '2.5rem', color: '#0f172a', fontWeight: '900' }}>85.4%</h2>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#10b981', fontWeight: '700' }}>Dentro del objetivo</p>
          </div>

          {/* Tarjeta de Riesgo: Ausentismo */}
          <div style={{ backgroundColor: '#fff1f2', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #ffe4e6' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <span style={{ color: '#9f1239', fontWeight: '800', fontSize: '0.9rem', textTransform: 'uppercase' }}>Tasa de Ausentismo</span>
              <span style={{ background: '#ffe4e6', color: '#be123c', padding: '8px', borderRadius: '10px', fontSize: '1.2rem' }}>⚠️</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '2.5rem', color: '#9f1239', fontWeight: '900' }}>14.6%</h2>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#e11d48', fontWeight: '700' }}>50 pacientes no llegaron hoy</p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <span style={{ color: '#64748b', fontWeight: '700', fontSize: '0.9rem', textTransform: 'uppercase' }}>Médicos en Turno</span>
              <span style={{ background: '#fef3c7', color: '#d97706', padding: '8px', borderRadius: '10px', fontSize: '1.2rem' }}>👨‍⚕️</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '2.5rem', color: '#0f172a', fontWeight: '900' }}>42<span style={{fontSize: '1.2rem', color: '#94a3b8'}}>/50</span></h2>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>8 profesionales libres</p>
          </div>

        </section>

        {/* 2. ZONA DE DATOS DETALLADOS (Gráficas y Tablas) */}
        <section style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '20px' }}>
          
          {/* Panel Izquierdo: Rendimiento por Especialidad (Simulación de Gráficas) */}
          <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' }}>
            <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', fontSize: '1.3rem', fontWeight: '800' }}>Saturación por Especialidad</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Barra 1 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '700', color: '#334155' }}>Medicina General</span>
                  <span style={{ fontWeight: '800', color: '#0f172a' }}>92%</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: '92%', height: '100%', backgroundColor: '#ef4444', borderRadius: '10px' }}></div>
                </div>
              </div>

              {/* Barra 2 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '700', color: '#334155' }}>Cardiología</span>
                  <span style={{ fontWeight: '800', color: '#0f172a' }}>75%</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: '75%', height: '100%', backgroundColor: '#f59e0b', borderRadius: '10px' }}></div>
                </div>
              </div>

              {/* Barra 3 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '700', color: '#334155' }}>Pediatría</span>
                  <span style={{ fontWeight: '800', color: '#0f172a' }}>45%</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: '45%', height: '100%', backgroundColor: '#10b981', borderRadius: '10px' }}></div>
                </div>
              </div>

            </div>
          </div>

          {/* Panel Derecho: Monitor de Actividad en Vivo */}
          <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' }}>
            <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', fontSize: '1.3rem', fontWeight: '800' }}>Monitor en Vivo</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', paddingBottom: '15px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ background: '#fee2e2', padding: '8px', borderRadius: '50%', fontSize: '0.9rem' }}>⚠️</div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Ausencia Registrada</p>
                  <p style={{ margin: '3px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Paciente CC. 1023*** faltó a cita de Ortopedia.</p>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Hace 2 min</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', paddingBottom: '15px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ background: '#e0f2fe', padding: '8px', borderRadius: '50%', fontSize: '0.9rem' }}>🔄</div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Reprogramación</p>
                  <p style={{ margin: '3px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Dra. Ana López (Cardiología) liberó espacio a las 14:00.</p>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Hace 15 min</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div style={{ background: '#dcfce7', padding: '8px', borderRadius: '50%', fontSize: '0.9rem' }}>✅</div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Atención Completada</p>
                  <p style={{ margin: '3px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Consultorio 4 terminó atención a tiempo.</p>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Hace 22 min</span>
                </div>
              </div>

            </div>
            
            <button style={{ width: '100%', marginTop: '20px', padding: '12px', background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '10px', color: '#475569', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              Ver historial completo
            </button>
          </div>

        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;