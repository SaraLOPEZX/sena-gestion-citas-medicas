import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function Login() {
  const navigate = useNavigate(); 

  const [tipoDocumento, setTipoDocumento] = useState("");
  const [numeroDocumento, setNumeroDocumento] = useState("");
  const [contrasena, setContrasena] = useState("");
  
  // Nuevo estado para hacer que el botón se vea profesional cuando carga
  const [cargando, setCargando] = useState(false);

  const handleIniciarSesion = (e) => {
    e.preventDefault(); 
    setCargando(true); // El botón cambiará a "Verificando..."

    // Simulamos que está yendo a la base de datos (tarda 1.5 segundos)
    // En nuestro próximo paso, ¡aquí pondremos la conexión real!
    setTimeout(() => {
      setCargando(false);
      // Como estamos probando, lo dejamos pasar directamente al panel
      navigate('/panel');
    }, 1500);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)', 
      padding: '20px', 
      fontFamily: 'Inter, system-ui, sans-serif' 
    }}>
      
      {/* Tarjeta Flotante Principal */}
      <div style={{ 
        backgroundColor: '#ffffff', 
        width: '100%', 
        maxWidth: '450px', 
        borderRadius: '24px', 
        padding: '40px 30px', 
        boxShadow: '0 20px 40px rgba(0, 143, 130, 0.1)' 
      }}>

        {/* Encabezado Amigable */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <img src={logoColibri} alt="Logo Colibrí" style={{ height: '70px', borderRadius: '16px', marginBottom: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }} />
          <h2 style={{ color: '#0f172a', fontSize: '2.2rem', fontWeight: '900', margin: '0 0 10px 0' }}>
            ¡Hola de nuevo! 👋
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0, fontWeight: '500' }}>
            Ingresa tus datos para acceder a tus servicios médicos.
          </p>
        </div>

        {/* Formulario Accesible */}
        <form onSubmit={handleIniciarSesion} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          
          {/* Tipo de Documento */}
          <div>
            <label style={{ display: 'block', color: '#1e293b', fontWeight: '800', marginBottom: '10px', fontSize: '1.05rem' }}>
              Tipo de Identificación
            </label>
            <select 
              value={tipoDocumento}
              onChange={(e) => setTipoDocumento(e.target.value)}
              required
              style={{ width: '100%', padding: '16px', borderRadius: '14px', border: '2px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '1.1rem', color: '#0f172a', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }}
            >
              <option value="" disabled>Seleccione una opción...</option>
              <option value="CC">Cédula de Ciudadanía (CC)</option>
              <option value="TI">Tarjeta de Identidad (TI)</option>
              <option value="CE">Cédula de Extranjería (CE)</option>
            </select>
          </div>

          {/* Número de Documento */}
          <div>
            <label style={{ display: 'block', color: '#1e293b', fontWeight: '800', marginBottom: '10px', fontSize: '1.05rem' }}>
              Número de Documento
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem' }}>🔢</span>
              <input 
                type="number" 
                value={numeroDocumento}
                onChange={(e) => setNumeroDocumento(e.target.value)}
                placeholder="Ej. 1023622367" 
                required 
                style={{ width: '100%', padding: '16px 16px 16px 50px', borderRadius: '14px', border: '2px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '1.1rem', color: '#0f172a', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <label style={{ display: 'block', color: '#1e293b', fontWeight: '800', marginBottom: '10px', fontSize: '1.05rem' }}>
              Contraseña
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem' }}>🔒</span>
              <input 
                type="password" 
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••••" 
                required 
                style={{ width: '100%', padding: '16px 16px 16px 50px', borderRadius: '14px', border: '2px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '1.1rem', color: '#0f172a', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Botón de Acción Principal */}
          <button 
            type="submit" 
            disabled={cargando}
            style={{ 
              marginTop: '15px',
              background: cargando ? '#cbd5e1' : 'linear-gradient(135deg, #008f82 0%, #00c4b4 100%)', 
              color: cargando ? '#64748b' : '#ffffff', 
              border: 'none', 
              padding: '18px', 
              borderRadius: '16px', 
              fontSize: '1.2rem', 
              fontWeight: '900', 
              cursor: cargando ? 'wait' : 'pointer',
              boxShadow: cargando ? 'none' : '0 8px 20px rgba(0, 143, 130, 0.3)',
              transition: 'all 0.3s ease'
            }}
          >
            {cargando ? '⏳ VERIFICANDO DATOS...' : 'INICIAR SESIÓN'}
          </button>

        </form>

        {/* Links Inferiores */}
        <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'center' }}>
          <a href="#" style={{ color: '#008f82', textDecoration: 'none', fontWeight: '700', fontSize: '1.05rem' }}>¿Olvidaste tu contraseña?</a>
          <p style={{ color: '#64748b', margin: 0, fontWeight: '500', fontSize: '1rem' }}>
            ¿Aún no tienes una cuenta? <a href="#" style={{ color: '#008f82', fontWeight: '800', textDecoration: 'none' }}>Regístrate aquí</a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;