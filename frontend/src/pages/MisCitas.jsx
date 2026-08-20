import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext'; 
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function MisCitas() {
  const navigate = useNavigate();
  const { citas, eliminarCita, obtenerEspecialidades } = useApp();
  
  const [listaEspecialidades, setListaEspecialidades] = useState([]);

  useEffect(() => {
    const cargarEspecialidades = async () => {
      const datos = await obtenerEspecialidades();
      if (datos) {
        setListaEspecialidades(datos);
      }
    };
    cargarEspecialidades();
  }, [obtenerEspecialidades]);

  const getNombreEspecialidad = (id) => {
    const especialidad = listaEspecialidades.find(esp => parseInt(esp.id) === parseInt(id));
    return especialidad ? especialidad.nombre.trim() : `Especialidad Médica`;
  };

  const handleCancelar = (idCitaBorrar) => {
    const seguro = window.confirm("¿Estás segura de que deseas cancelar esta cita médica?");
    if (seguro) {
      eliminarCita(idCitaBorrar);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0fdfa', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Navegación - Un poco más compacta */}
      <nav style={{ backgroundColor: '#ffffff', boxShadow: '0 2px 15px rgba(0,0,0,0.03)', padding: '12px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={logoColibri} alt="Logo EPS" style={{ height: '38px', width: 'auto', borderRadius: '6px' }} />
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#00766c', letterSpacing: '-0.5px' }}>EPS EGCM</span>
        </div>
        <button 
          onClick={() => navigate('/panel')}
          style={{ backgroundColor: '#f1f5f9', color: '#475569', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s' }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#e2e8f0'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#f1f5f9'}
        >
          Volver al Inicio
        </button>
      </nav>

      {/* Contenedor principal reducido a 750px para mejor proporción */}
      <main style={{ maxWidth: '750px', margin: '0 auto', padding: '40px 20px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h1 style={{ 
            fontSize: '2.4rem', 
            background: 'linear-gradient(135deg, #008f82 0%, #00d2bf 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '900',
            margin: '0 0 8px 0'
          }}>
            Tus Citas Médicas 🩺
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem', margin: 0, fontWeight: '500' }}>
            Gestiona tus citas médicas, reprograma o cancela.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {citas.length === 0 ? (
            <div style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '20px', 
              padding: '50px 20px', 
              textAlign: 'center',
              boxShadow: '0 8px 30px rgba(0,143,130,0.06)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '15px' }}>✨</div>
              <h3 style={{ color: '#1e293b', fontSize: '1.5rem', fontWeight: '800', margin: '0 0 10px 0' }}>¡Estás al día!</h3>
              <p style={{ color: '#64748b', fontSize: '1.05rem', margin: '0 0 25px 0' }}>No tienes citas pendientes en este momento.</p>
              <button 
                onClick={() => navigate('/agendar')}
                style={{ 
                  background: 'linear-gradient(135deg, #008f82 0%, #00c4b4 100%)', 
                  color: '#ffffff', 
                  border: 'none', 
                  padding: '12px 28px', 
                  borderRadius: '12px', 
                  fontSize: '1.05rem', 
                  fontWeight: '800', 
                  cursor: 'pointer', 
                  boxShadow: '0 6px 15px rgba(0, 143, 130, 0.25)',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                AGENDAR UNA CITA
              </button>
            </div>
          ) : (
            citas.map((cita) => (
              <div 
                key={cita.id} 
                style={{ 
                  backgroundColor: '#ffffff', 
                  borderRadius: '18px', 
                  padding: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.04)',
                  borderLeft: '8px solid #00c4b4',
                  gap: '20px',
                  flexWrap: 'wrap',
                  transition: 'all 0.3s ease', // <-- Suaviza la animación
                  cursor: 'default'
                }}
                // LA MAGIA DEL HOVER AQUÍ
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 25px rgba(0, 143, 130, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.04)';
                }}
              >
                
                <div style={{ flex: '1 1 min-content' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {cita.estado || 'CONFIRMADA'} ✅
                    </span>
                  </div>

                  <h3 style={{ color: '#0f172a', fontSize: '1.6rem', fontWeight: '800', margin: '0 0 16px 0' }}>
                    {getNombreEspecialidad(cita.especialidad_id)}
                  </h3>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ backgroundColor: '#f1f5f9', padding: '8px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', color: '#1e293b', fontWeight: '700' }}>
                      <span style={{ fontSize: '1.2rem' }}>📅</span> {cita.fecha}
                    </div>
                    <div style={{ backgroundColor: '#f0fdfa', border: '1.5px solid #ccfbf1', padding: '7px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', color: '#0f766e', fontWeight: '800' }}>
                      <span style={{ fontSize: '1.2rem' }}>⏰</span> {cita.hora}
                    </div>
                  </div>
                  
                  <p style={{ marginTop: '16px', color: '#64748b', fontSize: '0.95rem', fontWeight: '500', marginBottom: 0 }}>
                    Tipo de atención: <strong>{cita.tipo_cita || 'Consulta General'}</strong>
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '170px' }}>
                  <button 
                    onClick={() => navigate('/agendar')}
                    style={{ backgroundColor: '#e6f4f1', color: '#008f82', border: 'none', padding: '12px 16px', borderRadius: '10px', fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ccfbf1'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#e6f4f1'}
                  >
                    ✏️ Reprogramar
                  </button>
                  <button 
                    onClick={() => handleCancelar(cita.id)}
                    style={{ backgroundColor: '#fef2f2', color: '#ef4444', border: 'none', padding: '12px 16px', borderRadius: '10px', fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                  >
                    ❌ Cancelar Cita
                  </button>
                </div>
                
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default MisCitas;