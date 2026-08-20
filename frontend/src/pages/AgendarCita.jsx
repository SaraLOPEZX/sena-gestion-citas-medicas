import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function AgendarCita() {
  const navigate = useNavigate();
  const { agregarCita, obtenerEspecialidades } = useApp();

  // Estados
  const [citaConfirmada, setCitaConfirmada] = useState(false);
  const [especialidades, setEspecialidades] = useState([]);
  const [especialidad_id, setEspecialidad] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const hoy = new Date().toISOString().split('T')[0];

  useEffect(() => {
    // 1. Al cargar esta página, traemos las especialidades del servidor
    const cargarEspecialidades = async () => {
      const datos = await obtenerEspecialidades();
      if (datos) {
        setEspecialidades(datos);
      }
    };
    cargarEspecialidades();
  }, []); 

  const handleConfirmar = async () => {
    // 1. Validaciones básicas
    if (!especialidad_id || !fecha || !hora) {
      alert("Por favor, completa todos los campos. Selecciona una especialidad.");
      return;
    }

    if (fecha < hoy) {
      alert("La fecha seleccionada ya pasó. Por favor elige una fecha futura.");
      return;
    }

    // 2. Armamos el paquete de datos ¡AHORA SÍ CON TODO LO QUE PIDE LA BASE DE DATOS!
    const nuevaCita = {
      especialidad_id: parseInt(especialidad_id),
      fecha: fecha,
      hora: hora,
      paciente_id: 3, // ID temporal para que la relación funcione
      medico_id: 1,   // ID temporal para que la relación funcione
      estado: 'Agendada',
      tipo_cita: 'Consulta General' // <--- ¡AQUÍ ESTÁ LA MAGIA! Solución al error 23502
    };

    // 3. Intentamos guardar y ESPERAMOS la respuesta
    const guardadoExitoso = await agregarCita(nuevaCita);

    if (guardadoExitoso) {
      setCitaConfirmada(true);
    } else {
      alert("No se pudo guardar la cita. Revisa la consola del servidor Node para ver el error exacto.");
    }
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
          <h1 className="welcome-title">Agendar Nueva Cita 🩺</h1>
          <p className="welcome-subtitle">Sigue estos sencillos pasos para programar tu consulta.</p>
        </div>

        <div className="login-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '2.5rem 2rem' }}>
          {citaConfirmada ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '4rem', marginBottom: '15px' }}>✅</div>
              <h2 style={{ color: '#008f82', marginBottom: '10px', fontSize: '1.8rem' }}>¡Cita Agendada!</h2>
              <p style={{ color: '#64748b', marginBottom: '30px', fontSize: '1.05rem' }}>
                Tu cita ha sido guardada exitosamente en el sistema. Te esperamos.
              </p>
              <button 
                type="button" 
                className="login-btn" 
                onClick={() => navigate('/miscitas')} 
                style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}
              >
                VER MIS CITAS
              </button>
            </div>
          ) : (
            <>
              <div style={{ backgroundColor: '#f0fdfa', padding: '12px', borderRadius: '8px', marginBottom: '25px', border: '1px solid #ccfbf1', textAlign: 'center' }}>
                <span style={{ fontSize: '1.2rem', display: 'block', marginBottom: '3px' }}>💡</span>
                <span style={{ color: '#00766c', fontSize: '0.95rem', fontWeight: '500' }}>
                  <strong>Nota:</strong> Tómate tu tiempo. Por favor, selecciona la especialidad y dinos qué fecha y hora se ajustan mejor.
                </span>
              </div>

              <form className="login-form" style={{ gap: '1.2rem' }}>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '1rem' }}>
                    1. ¿Qué especialidad necesitas?
                  </label>
                  <select 
                    className="input-field" 
                    value={especialidad_id} 
                    onChange={(e) => setEspecialidad(e.target.value)} 
                    style={{ fontSize: '0.95rem', padding: '0.9rem' }}
                  >
                    <option value="" disabled>Toca aquí para elegir...</option>
                    { especialidades.map((esp) => (
                      <option key={esp.id} value={esp.id}>
                        {esp.nombre}
                      </option>
                    )) }
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '1rem' }}>
                    2. ¿Qué día te gustaría venir?
                  </label>
                 <input 
                    type="date" 
                    className="input-field" 
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    min={hoy} 
                    required 
                    style={{ fontSize: '0.95rem', padding: '0.9rem' }} 
                />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#1e293b', fontWeight: '600', fontSize: '1rem' }}>
                    3. ¿A qué hora prefieres?
                  </label>
                  <input 
                    type="time" 
                    className="input-field" 
                    value={hora} 
                    onChange={(e) => setHora(e.target.value)} 
                    required 
                    style={{ fontSize: '0.95rem', padding: '0.9rem' }} 
                  />
                </div>

                <button 
                  type="button" 
                  className="login-btn" 
                  onClick={handleConfirmar} 
                  style={{ marginTop: '15px', padding: '1rem', fontSize: '1.05rem' }}
                >
                  CONFIRMAR MI CITA
                </button>

              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default AgendarCita;