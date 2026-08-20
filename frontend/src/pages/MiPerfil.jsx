import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function MiPerfil() {
  const navigate = useNavigate();

  const [editando, setEditando] = useState(false);
  const [guardado, setGuardado] = useState(false);

  const [datos, setDatos] = useState({
    nombre: 'Sara',
    documento: 'C.C. 1023622367',
    plan: 'EPS Prepagada',
    correo: 'sara.estudiante@eps.com',
    telefono: '300 000 0000',
    direccion: 'Sabaneta, Antioquia'
  });

  const handleChange = (e) => {
    setDatos({
      ...datos,
      [e.target.name]: e.target.value
    });
  };

  const handleGuardar = () => {
    setEditando(false); 
    setGuardado(true);  
    setTimeout(() => {
      setGuardado(false);
    }, 3000);
  };

  return (
    <div className="dashboard-bg">
      <nav className="navbar">
        <div className="nav-logo">
          <img src={logoColibri} alt="Logo EPS" className="nav-colibri" />
          <span className="nav-title">EPS EGCM</span>
        </div>
        <button className="logout-btn" onClick={() => navigate('/panel')}>
          Volver al Panel
        </button>
      </nav>

      <main className="dashboard-content">
        <div className="welcome-section" style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 className="welcome-title">Mi Perfil 👤</h1>
          <p className="welcome-subtitle">Administra tu información personal y de contacto.</p>
        </div>

        <div className="login-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '2.5rem 2.5rem' }}>
          
          {/* Avatar y Etiqueta */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px' }}>
            <div style={{ width: '85px', height: '85px', borderRadius: '50%', backgroundColor: '#008f82', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '12px', boxShadow: '0 4px 10px rgba(0, 143, 130, 0.2)' }}>
              {datos.nombre.charAt(0)}
            </div>
            <span style={{ backgroundColor: '#fef08a', color: '#854d0e', padding: '6px 18px', borderRadius: '20px', fontWeight: '700', fontSize: '0.9rem', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              ⭐ {datos.plan}
            </span>
          </div>

          {guardado && (
            <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '12px', borderRadius: '8px', textAlign: 'center', marginBottom: '25px', fontWeight: '600', border: '1px solid #bbf7d0' }}>
              ✅ ¡Datos actualizados correctamente!
            </div>
          )}

          <form className="login-form" style={{ gap: '25px' }}>
            
            {/* --- SECCIÓN 1: IDENTIDAD --- */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ color: '#005f66', fontSize: '1.05rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '8px', marginBottom: '5px' }}>
                📋 Información Personal
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ color: '#475569', fontWeight: '600', fontSize: '0.9rem' }}>Nombre Completo</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={datos.nombre} 
                  disabled
                  style={{ width: '100%', backgroundColor: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1', cursor: 'not-allowed' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ color: '#475569', fontWeight: '600', fontSize: '0.9rem' }}>Documento de Identidad</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={datos.documento} 
                  disabled
                  style={{ width: '100%', backgroundColor: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1', cursor: 'not-allowed' }}
                />
              </div>
            </div>

            {/* --- SECCIÓN 2: CONTACTO --- */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ color: '#005f66', fontSize: '1.05rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '8px', marginBottom: '5px' }}>
                📞 Datos de Contacto
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '0.9rem' }}>Correo Electrónico</label>
                <input 
                  type="email" 
                  name="correo"
                  className="input-field" 
                  value={datos.correo} 
                  onChange={handleChange}
                  disabled={!editando}
                  style={{ width: '100%', backgroundColor: editando ? 'white' : '#f8fafc', borderColor: editando ? '#008f82' : '#cbd5e1', transition: 'all 0.3s' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '0.9rem' }}>Teléfono Celular</label>
                <input 
                  type="text" 
                  name="telefono"
                  className="input-field" 
                  value={datos.telefono} 
                  onChange={handleChange}
                  disabled={!editando}
                  style={{ width: '100%', backgroundColor: editando ? 'white' : '#f8fafc', borderColor: editando ? '#008f82' : '#cbd5e1', transition: 'all 0.3s' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '0.9rem' }}>Dirección de Residencia</label>
                <input 
                  type="text" 
                  name="direccion"
                  className="input-field" 
                  value={datos.direccion} 
                  onChange={handleChange}
                  disabled={!editando}
                  style={{ width: '100%', backgroundColor: editando ? 'white' : '#f8fafc', borderColor: editando ? '#008f82' : '#cbd5e1', transition: 'all 0.3s' }}
                />
              </div>
            </div>

           {/* --- BOTONES --- */}
            <div style={{ marginTop: '15px' }}>
              {editando ? (
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button type="button" onClick={() => setEditando(false)} style={{ flex: 1, padding: '0.6rem', backgroundColor: 'white', color: '#64748b', border: '1.5px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.3s' }}>
                    Cancelar
                  </button>
                  <button type="button" className="login-btn" onClick={handleGuardar} style={{ flex: 1, padding: '0.6rem', margin: '0', borderRadius: '8px', fontSize: '0.9rem', boxShadow: '0 4px 6px -1px rgba(0, 143, 130, 0.2)' }}>
                    Guardar cambios
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button type="button" onClick={() => setEditando(true)} style={{ padding: '0.6rem 2rem', backgroundColor: '#f0fdfa', color: '#008f82', border: '1px solid #ccfbf1', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem', transition: 'background 0.3s' }}>
                    Editar mis datos
                  </button>
                </div>
              )}
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default MiPerfil;