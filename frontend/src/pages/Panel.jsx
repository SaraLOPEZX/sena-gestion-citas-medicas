import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; // Usamos el mismo logo del Login

function Panel() {
  const navigate = useNavigate();

  // Esta función nos devuelve a la puerta cuando cerramos sesión
  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-bg">
      
      {/* 1. La Barra Superior */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src={logoColibri} alt="Logo EPS" className="nav-colibri" />
          <span className="nav-title">EPS EGCM</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </nav>

      {/* 2. El Contenido Central */}
      <main className="dashboard-content">
        
        {/* Saludo */}
        <div className="welcome-section">
          <h1 className="welcome-title">¡Hola, Sara! 👋</h1>
          <p className="welcome-subtitle">¿Qué te gustaría hacer hoy en tu EPS?</p>
        </div>

        {/* 3. Las Tarjetas Mágicas */}
        <div className="cards-grid">
          
          <div className="action-card">
            <div className="card-icon">📅</div>
            <h3>Agendar Cita</h3>
            <p>Programa una nueva cita médica general o con un especialista.</p>
           <button className="card-btn" onClick={() => navigate('/agendar')}>Agendar ahora</button>
          </div>

          <div className="action-card">
            <div className="card-icon">📋</div>
            <h3>Mis Citas</h3>
            <p>Revisa, cancela o reprograma las citas que tienes pendientes.</p>
            <button className="card-btn" onClick={() => navigate('/miscitas')}>Ver agenda</button>
          </div>

          <div className="action-card">
            <div className="card-icon">🩺</div>
            <h3>Resultados</h3>
            <p>Descarga tus exámenes de laboratorio y diagnósticos médicos.</p>
          <button className="card-btn" onClick={() => navigate('/resultados')}>Ver historial</button>
          </div>

          <div className="action-card">
            <div className="card-icon">👤</div>
            <h3>Mi Perfil</h3>
            <p>Actualiza tus datos personales, de contacto y residencia.</p>
           <button className="card-btn" onClick={() => navigate('/perfil')}>Editar perfil</button>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Panel;