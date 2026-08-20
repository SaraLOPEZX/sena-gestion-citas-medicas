import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function ConfiguracionEPS() {
  const navigate = useNavigate();

  // Estados de los interruptores (Toggles)
  const [notifSms, setNotifSms] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [autoCancelacion, setAutoCancelacion] = useState(false);
  const [apiActiva, setApiActiva] = useState(false);
  const [cambiosPendientes, setCambiosPendientes] = useState(false);

  // Componente de Interruptor (Toggle)
  const ToggleSwitch = ({ activo, onChange }) => (
    <div 
      onClick={() => { onChange(); setCambiosPendientes(true); }}
      style={{
        width: '46px', height: '26px', borderRadius: '30px', cursor: 'pointer',
        backgroundColor: activo ? '#00c4b4' : '#cbd5e1',
        position: 'relative', transition: 'background-color 0.3s ease'
      }}
    >
      <div style={{
        width: '20px', height: '20px', backgroundColor: '#ffffff', borderRadius: '50%',
        position: 'absolute', top: '3px', left: activo ? '23px' : '3px',
        transition: 'left 0.3s ease', boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
      }} />
    </div>
  );

  const handleInputChange = () => setCambiosPendientes(true);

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
          <button style={{ backgroundColor: 'transparent', color: '#cbd5e1', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}>
            <span>👥</span> Pacientes
          </button>
          
          <button style={{ backgroundColor: 'rgba(0, 196, 180, 0.15)', color: '#00c4b4', border: 'none', padding: '12px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
            <span>⚙️</span> Configuración del Sistema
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
      <main style={{ marginLeft: '260px', flex: 1, padding: '40px 50px 120px 50px', position: 'relative' }}>
        
        {/* Contenedor central para evitar que se desborde en pantallas gigantes */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <header style={{ marginBottom: '35px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
            <h1 style={{ margin: 0, fontSize: '2.2rem', color: '#0f172a', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Configuración del Tenant ⚙️
            </h1>
            <p style={{ margin: '8px 0 0 0', color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
              Ajustes globales, reglas de negocio y parámetros de la clínica.
            </p>
          </header>

          {/* GRID DE 2 COLUMNAS (La magia del balance visual) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px' }}>
            
            {/* SECCIÓN 1: IDENTIDAD VISUAL (Ocupa todo el ancho superior) */}
            <div style={{ gridColumn: '1 / -1', backgroundColor: '#ffffff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '1.2rem', fontWeight: '800' }}>Identidad Institucional</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Logo y datos de contacto públicos de la EPS.</p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '25px', marginBottom: '30px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: '#f8fafc', border: '2px dashed #cbd5e1', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem' }}>🏢</div>
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                    <button style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem' }}>Subir nuevo logo</button>
                    <button style={{ background: '#f1f5f9', color: '#475569', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem' }}>Remover</button>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#94a3b8' }}>Recomendado: 512x512px (PNG o JPG).</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Nombre de la Clínica/EPS</label>
                  <input onChange={handleInputChange} type="text" defaultValue="EPS EGCM" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', color: '#0f172a' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Correo de Soporte</label>
                  <input onChange={handleInputChange} type="email" defaultValue="soporte@egcm.com" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', color: '#0f172a' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Dirección de la Sede Principal</label>
                  <input onChange={handleInputChange} type="text" defaultValue="Sede Central Medellín, Colombia" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', color: '#0f172a' }} />
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: NOTIFICACIONES (Columna Izquierda) */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '1.2rem', fontWeight: '800' }}>Automatizaciones</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Interacción con los pacientes.</p>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '15px', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <p style={{ margin: '0 0 4px 0', color: '#0f172a', fontWeight: '700', fontSize: '0.95rem' }}>Recordatorios SMS 📱</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem' }}>Enviar SMS 24h antes.</p>
                  </div>
                  <ToggleSwitch activo={notifSms} onChange={() => setNotifSms(!notifSms)} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '15px', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <p style={{ margin: '0 0 4px 0', color: '#0f172a', fontWeight: '700', fontSize: '0.95rem' }}>Confirmaciones Email ✉️</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem' }}>Comprobantes de citas.</p>
                  </div>
                  <ToggleSwitch activo={notifEmail} onChange={() => setNotifEmail(!notifEmail)} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: '0 0 4px 0', color: '#0f172a', fontWeight: '700', fontSize: '0.95rem' }}>Cancelación Auto ⚠️</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem' }}>Tras 15 min de retraso.</p>
                  </div>
                  <ToggleSwitch activo={autoCancelacion} onChange={() => setAutoCancelacion(!autoCancelacion)} />
                </div>
              </div>
            </div>

            {/* SECCIÓN 3: HORARIOS (Columna Derecha) */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '1.2rem', fontWeight: '800' }}>Horarios del Sistema</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Límites de agendamiento.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Apertura</label>
                    <input onChange={handleInputChange} type="time" defaultValue="07:00" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a' }} />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Cierre</label>
                    <input onChange={handleInputChange} type="time" defaultValue="18:00" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Zona Horaria del Servidor</label>
                  <select onChange={handleInputChange} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a', backgroundColor: '#fff' }}>
                    <option>América/Bogotá (GMT-5)</option>
                    <option>América/Lima (GMT-5)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECCIÓN 4: SUSCRIPCIÓN (Columna Izquierda) */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '1.2rem', fontWeight: '800' }}>Licencia Latios SaaS</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Detalles de tu plan actual.</p>
              </div>
              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ margin: '0 0 5px 0', color: '#0f172a', fontWeight: '800', fontSize: '1.05rem' }}>Plan Pro Multitenant</p>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>Hasta 50 médicos.</p>
                </div>
                <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '6px 12px', borderRadius: '20px', fontWeight: '800', fontSize: '0.8rem' }}>Estado: Activo</span>
              </div>
            </div>

            {/* SECCIÓN 5: INTEGRACIONES API (Columna Derecha - NUEVA) */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '1.2rem', fontWeight: '800' }}>Desarrolladores y API</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Conecta la EPS con CRMs externos.</p>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <p style={{ margin: 0, color: '#0f172a', fontWeight: '700', fontSize: '0.95rem' }}>Acceso a API REST</p>
                <ToggleSwitch activo={apiActiva} onChange={() => setApiActiva(!apiActiva)} />
              </div>
              
              {apiActiva ? (
                <div style={{ backgroundColor: '#0f172a', borderRadius: '8px', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <code style={{ color: '#10b981', fontSize: '0.85rem' }}>sk_test_51Nx...89pz</code>
                  <button style={{ background: '#334155', border: 'none', color: '#fff', padding: '5px 10px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}>Copiar</button>
                </div>
              ) : (
                <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', fontStyle: 'italic' }}>Activa la API para generar un token.</p>
              )}
            </div>

          </div>
        </div>

        {/* BARRA DE ACCIÓN FLOTANTE */}
        <div style={{ 
          position: 'fixed', bottom: '0', left: '260px', right: '0', 
          backgroundColor: '#ffffff', padding: '20px 50px', 
          borderTop: '1px solid #e2e8f0', boxShadow: '0 -4px 15px rgba(0,0,0,0.02)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          zIndex: 90
        }}>
          <div>
            {cambiosPendientes ? (
              <span style={{ color: '#d97706', fontWeight: '700', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', backgroundColor: '#fbbf24', borderRadius: '50%', display: 'inline-block' }}></span>
                Tienes cambios sin guardar
              </span>
            ) : (
              <span style={{ color: '#64748b', fontWeight: '500', fontSize: '0.95rem' }}>
                Sistema actualizado y en línea.
              </span>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            {cambiosPendientes && (
              <button onClick={() => setCambiosPendientes(false)} style={{ background: 'transparent', color: '#64748b', border: 'none', fontWeight: '700', cursor: 'pointer', fontSize: '0.95rem' }}>
                Descartar
              </button>
            )}
            <button 
              onClick={() => { if(cambiosPendientes) { alert("Guardado"); setCambiosPendientes(false); } }}
              style={{ 
                background: cambiosPendientes ? 'linear-gradient(135deg, #00c4b4 0%, #008f82 100%)' : '#e2e8f0', 
                color: cambiosPendientes ? '#ffffff' : '#94a3b8', 
                border: 'none', padding: '12px 30px', borderRadius: '10px', fontSize: '0.95rem', fontWeight: '800', 
                cursor: cambiosPendientes ? 'pointer' : 'not-allowed', transition: 'all 0.3s' 
              }}
            >
              Guardar Configuración
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}

export default ConfiguracionEPS;