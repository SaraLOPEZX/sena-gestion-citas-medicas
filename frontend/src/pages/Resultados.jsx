import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg';

function Resultados() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');

  // 1. Nombres Médicos Correctos
  const [resultados] = useState([
    { 
      id: 1, 
      examen: 'Hemograma Automatizado con Diferencial', 
      fecha: '02/05/2026', 
      lugar: 'Sede Principal - Laboratorio', 
      estado: 'Disponible' 
    },
    { 
      id: 2, 
      examen: 'Radiografía de Tórax (PA y Lateral)', 
      fecha: '15/04/2026', 
      lugar: 'Unidad de Ayudas Diagnósticas', 
      estado: 'Disponible' 
    },
    { 
      id: 3, 
      examen: 'Ecografía de Abdomen Total', 
      fecha: '04/05/2026', 
      lugar: 'Sede Sabaneta - Piso 2', 
      estado: 'Pendiente' 
    },
    { 
      id: 4, 
      examen: 'Perfil Lipídico Completo (Colesterol/Triglicéridos)', 
      fecha: '28/04/2026', 
      lugar: 'Sede Principal - Laboratorio', 
      estado: 'Disponible' 
    },
    { 
      id: 5, 
      examen: 'Uroanálisis con Sedimento y Densidad', 
      fecha: '03/05/2026', 
      lugar: 'Sede Principal - Laboratorio', 
      estado: 'Disponible' 
    }
  ]);

  const resultadosFiltrados = resultados.filter(item => 
    item.examen.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleDescargar = (nombreExamen) => {
    alert(`Generando documento cifrado para: ${nombreExamen} 📄`);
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
          <h1 className="welcome-title">Historia Clínica: Resultados 🔬</h1>
          <p className="welcome-subtitle">Portal oficial de consulta para el paciente.</p>
        </div>

        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          
          {/* 2. BARRA DE BÚSQUEDA MEJORADA */}
          <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', backgroundColor: 'white', borderRadius: '12px', padding: '5px 15px', border: '1.5px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Escribe el nombre del examen que buscas..." 
              style={{ border: 'none', outline: 'none', width: '100%', padding: '12px 0', fontSize: '0.95rem', color: '#1e293b' }}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {busqueda && (
              <button 
                onClick={() => setBusqueda('')} 
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }}
              >
                ✕
              </button>
            )}
          </div>
          
          {/* Contador de resultados */}
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '10px', paddingLeft: '5px' }}>
            Se encontraron <strong>{resultadosFiltrados.length}</strong> registros
          </p>

          {/* 3. LISTA DE RESULTADOS */}
          {resultadosFiltrados.length > 0 ? (
            resultadosFiltrados.map((item) => (
              <div 
                key={item.id} 
                className="login-card" 
                style={{ 
                  marginBottom: '15px', 
                  padding: '18px 22px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  maxWidth: '100%',
                  borderLeft: `5px solid ${item.estado === 'Disponible' ? '#008f82' : '#facc15'}`,
                  transition: 'all 0.2s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                    <h3 style={{ color: '#0f172a', margin: '0', fontSize: '1.05rem', fontWeight: '700' }}>{item.examen}</h3>
                    <span style={{ 
                      backgroundColor: item.estado === 'Disponible' ? '#f0fdf4' : '#fffbeb', 
                      color: item.estado === 'Disponible' ? '#166534' : '#92400e', 
                      padding: '2px 8px', 
                      borderRadius: '6px', 
                      fontSize: '0.65rem', 
                      textTransform: 'uppercase',
                      fontWeight: '800',
                      letterSpacing: '0.5px'
                    }}>
                      {item.estado}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '15px', marginTop: '5px' }}>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>
                      <strong>Fecha:</strong> {item.fecha}
                    </p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>
                      <strong>Lugar:</strong> {item.lugar}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => handleDescargar(item.examen)}
                  disabled={item.estado === 'Pendiente'}
                  style={{ 
                    backgroundColor: item.estado === 'Disponible' ? '#008f82' : '#f1f5f9', 
                    color: item.estado === 'Disponible' ? 'white' : '#94a3b8', 
                    border: 'none', 
                    padding: '10px 16px', 
                    borderRadius: '8px', 
                    cursor: item.estado === 'Disponible' ? 'pointer' : 'not-allowed', 
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    transition: 'all 0.3s'
                  }}
                >
                  {item.estado === 'Disponible' ? 'Descargar' : 'En proceso'}
                </button>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '50px', backgroundColor: 'white', borderRadius: '15px' }}>
              <p style={{ color: '#94a3b8' }}>No hay resultados que coincidan con tu búsqueda.</p>
            </div>
          )}

          <div style={{ marginTop: '40px', padding: '20px', borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
              Los resultados aquí presentados son de carácter informativo y deben ser validados por su médico tratante.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Resultados;