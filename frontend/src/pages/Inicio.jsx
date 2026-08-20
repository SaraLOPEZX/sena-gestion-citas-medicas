import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import logoColibri from '../assets/colibri.jpg'; 

function Inicio() {
  const navigate = useNavigate();

  const [imagenActual, setImagenActual] = useState(0);
  const imagenesCarrusel = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80", 
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80", 
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80"  
  ];

  useEffect(() => {
    const intervalo = setInterval(() => {
      setImagenActual((prev) => (prev === imagenesCarrusel.length - 1 ? 0 : prev + 1));
    }, 4500); 
    return () => clearInterval(intervalo);
  }, [imagenesCarrusel.length]);

  return (
    <>
      <style>{`
        @keyframes floatChill {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
      `}</style>

      {/* CONTENEDOR GENERAL */}
      <div style={{ fontFamily: 'Inter, system-ui, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        {/* --- NAVEGACIÓN DESTACADA --- */}
        <nav style={{ 
          background: 'rgba(255, 255, 255, 0.9)', 
          backdropFilter: 'blur(12px)', 
          borderBottom: '1px solid rgba(0, 143, 130, 0.15)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)', 
          padding: '15px 40px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          position: 'fixed', 
          width: '100%',
          boxSizing: 'border-box',
          top: 0, 
          zIndex: 100 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img src={logoColibri} alt="Logo EGCM" style={{ height: '42px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} />
            <span style={{ color: '#0f172a', fontSize: '1.6rem', fontWeight: '900', letterSpacing: '-0.5px' }}>EPS EGCM</span>
          </div>

          <div>
            <button
              onClick={() => navigate('/login')}
              style={{ 
                backgroundColor: '#ffffff', 
                color: '#008f82', 
                border: '2px solid #00c4b4', 
                padding: '10px 28px', 
                borderRadius: '50px', 
                fontSize: '0.95rem', 
                fontWeight: '800', 
                cursor: 'pointer', 
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 10px rgba(0, 196, 180, 0.15)'
              }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = '#00c4b4'; e.target.style.color = '#ffffff'; e.target.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = '#ffffff'; e.target.style.color = '#008f82'; e.target.style.transform = 'translateY(0)'; }}
            >
              Portal Pacientes
            </button>
          </div>
        </nav>

        {/* --- HEADER: PANTALLA DIVIDIDA --- */}
        <header style={{ display: 'flex', flexWrap: 'wrap', minHeight: '100vh', paddingTop: '72px' }}>
          
          {/* Lado Izquierdo: Carrusel Full-Bleed */}
          <div style={{ flex: '1 1 50%', position: 'relative', overflow: 'hidden', minHeight: '500px' }}>
            {imagenesCarrusel.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt={`Clínica ${index + 1}`}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  position: 'absolute', 
                  top: 0, 
                  left: 0,
                  opacity: imagenActual === index ? 1 : 0,
                  transform: imagenActual === index ? 'scale(1.05)' : 'scale(1)', 
                  transition: 'opacity 1.2s ease-in-out, transform 8s ease-out' 
                }} 
              />
            ))}
            
            {/* Sombra interna para darle profundidad sin oscurecer mucho */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,74,67,0.3) 0%, rgba(0,0,0,0) 40%)', zIndex: 2 }}></div>

            {/* --- WIDGET PERFECCIONADO: MÁS CHILL Y ESTIRADO --- */}
            <div style={{ 
              position: 'absolute', bottom: '40px', right: '40px', 
              width: '460px', /* Más estirado horizontalmente */
              background: 'rgba(255, 255, 255, 0.35)', /* Súper transparente para que fusione con la foto */
              backdropFilter: 'blur(24px)', /* Mucho más borroso para legibilidad */
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.5)', /* Borde de cristal elegante */
              padding: '24px 28px', 
              borderRadius: '24px', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.12)', 
              zIndex: 5,
              animation: 'floatChill 5s ease-in-out infinite'
            }}>
              {/* Título integrado, sin líneas duras */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <div style={{ background: '#00c4b4', width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 10px #00c4b4' }}></div>
                <h4 style={{ margin: 0, color: '#0f172a', fontSize: '1.05rem', fontWeight: '800', letterSpacing: '0.5px' }}>
                  Gestión Inteligente
                </h4>
              </div>

              {/* Items organizados en formato de "píldoras" para romper el bloque vertical */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.65)', padding: '10px 14px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 45%', transition: 'background 0.3s' }}>
                  <span style={{ fontSize: '1.1rem' }}>📱</span>
                  <span style={{ color: '#334155', fontWeight: '600', fontSize: '0.85rem' }}>Avisos SMS</span>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.65)', padding: '10px 14px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 45%', transition: 'background 0.3s' }}>
                  <span style={{ fontSize: '1.1rem' }}>⏳</span>
                  <span style={{ color: '#334155', fontWeight: '600', fontSize: '0.85rem' }}>Cancela a 15 min</span>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.65)', padding: '10px 14px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 100%', transition: 'background 0.3s' }}>
                  <span style={{ fontSize: '1.1rem' }}>🔄</span>
                  <span style={{ color: '#334155', fontWeight: '600', fontSize: '0.85rem' }}>Reprograma a un solo clic sin llamadas</span>
                </div>
              </div>
            </div>
            {/* -------------------------------------------------- */}

          </div>

          {/* Lado Derecho: Textos y Degradado */}
          <div style={{ 
            flex: '1 1 50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 8%', position: 'relative', zIndex: 4,
            background: 'radial-gradient(circle at top right, #f0fdfa 0%, #ffffff 50%, #f1f5f9 100%)'
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
              <div style={{ display: 'flex', color: '#fbbf24', fontSize: '1.2rem' }}>★★★★★</div>
              <span style={{ color: '#64748b', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.5px' }}>+5,000 familias confían en nosotros</span>
            </div>

            <h1 style={{ fontSize: '4rem', fontWeight: '900', color: '#0f172a', marginBottom: '25px', lineHeight: '1.1', letterSpacing: '-1.5px' }}>
              Salud humana, <br/>
              <span style={{ color: '#008f82' }}>tecnología invisible.</span>
            </h1>
            
            <p style={{ fontSize: '1.2rem', color: '#475569', marginBottom: '20px', fontWeight: '500', lineHeight: '1.7' }}>
              La <strong>EPS EGCM</strong> nació al ver a nuestros abuelos frustrarse con sistemas médicos complejos. Decidimos construir algo diferente: una plataforma tan intuitiva que usarla se siente natural.
            </p>
            
            <p style={{ fontSize: '1.2rem', color: '#475569', marginBottom: '40px', fontWeight: '500', lineHeight: '1.7' }}>
              Olvídate de las filas y los enredos. Accede a nuestra plataforma y gestiona la salud de toda tu familia sin complicaciones.
            </p>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/login')}
                style={{ 
                  background: 'linear-gradient(135deg, #00c4b4 0%, #008f82 100%)', color: '#ffffff', border: 'none', 
                  padding: '16px 40px', borderRadius: '50px', fontSize: '1.1rem', fontWeight: '800', cursor: 'pointer', 
                  boxShadow: '0 8px 20px rgba(0, 143, 130, 0.25)', transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 25px rgba(0, 143, 130, 0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 143, 130, 0.25)'; }}
              >
                Agendar una cita 📅
              </button>
            </div>
          </div>
        </header>

        {/* --- SECCIÓN BENEFICIOS --- */}
        <section style={{ padding: '100px 20px', backgroundColor: '#eef8f6', position: 'relative' }}>
          <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.8rem', color: '#0f172a', fontWeight: '900', letterSpacing: '-1px' }}>
                ¿Por qué elegir <span style={{ color: '#008f82' }}>EGCM</span>?
              </h2>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '35px', justifyContent: 'center' }}>
              <div 
                style={{ flex: '1 1 300px', backgroundColor: '#ffffff', padding: '45px 35px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)', textAlign: 'center', transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 143, 130, 0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.04)'; }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>👵👴</div>
                <h3 style={{ color: '#0f172a', fontSize: '1.5rem', marginBottom: '15px', fontWeight: '800' }}>Súper Intuitiva</h3>
                <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: '1.6' }}>Diseñamos botones grandes y letras claras para que cualquier adulto mayor la use sin frustraciones.</p>
              </div>

              <div 
                style={{ flex: '1 1 300px', backgroundColor: '#ffffff', padding: '45px 35px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)', textAlign: 'center', transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 143, 130, 0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.04)'; }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>⏱️</div>
                <h3 style={{ color: '#0f172a', fontSize: '1.5rem', marginBottom: '15px', fontWeight: '800' }}>Cero Filas</h3>
                <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: '1.6' }}>Tu tiempo vale oro. Programa, cancela o revisa tus citas desde tu celular a cualquier hora.</p>
              </div>

              <div 
                style={{ flex: '1 1 300px', backgroundColor: '#ffffff', padding: '45px 35px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)', textAlign: 'center', transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 143, 130, 0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.04)'; }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>❤️</div>
                <h3 style={{ color: '#0f172a', fontSize: '1.5rem', marginBottom: '15px', fontWeight: '800' }}>100% Humano</h3>
                <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: '1.6' }}>Aunque somos digitales, detrás de la pantalla hay médicos reales preocupados por tu salud.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- PIE DE PÁGINA --- */}
        <footer style={{ backgroundColor: '#0f172a', padding: '60px 20px', color: '#94a3b8', textAlign: 'center', marginTop: 'auto' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <h3 style={{ color: '#ffffff', fontSize: '1.8rem', margin: '0 0 10px 0', fontWeight: '900' }}>EPS EGCM</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>Llevando la salud al entorno digital con humanidad y empatía.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', fontWeight: '600' }}>
              <a href="#" style={{ color: '#00c4b4', textDecoration: 'none' }}>Términos y Condiciones</a>
              <a href="#" style={{ color: '#00c4b4', textDecoration: 'none' }}>Políticas de Privacidad</a>
              <a href="#" style={{ color: '#00c4b4', textDecoration: 'none' }}>Atención al Usuario</a>
            </div>
            <p style={{ marginTop: '40px', fontSize: '0.9rem', opacity: 0.7 }}>© 2026 EPS EGCM. Todos los derechos reservados. Desarrollado con 💚 en Medellín, Colombia.</p>
          </div>
        </footer>

      </div>
    </>
  );
}

export default Inicio;