import { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [citas, setCitas] = useState([]);

  // 1. Cargar las citas desde el servidor al iniciar
  useEffect(() => {
    const obtenerCitas = async () => {
      try {
        const respuesta = await fetch('http://localhost:3000/api/citas');
        if (respuesta.ok) {
          const datos = await respuesta.json();
          setCitas(datos);
        }
      } catch (error) {
        console.error("Error al cargar citas:", error);
      }
    };
    obtenerCitas();
  }, []);

  // 2. Agregar cita (Devuelve true si el servidor respondió OK)
  const agregarCita = async (nuevaCita) => {
    try {
      const respuesta = await fetch('http://localhost:3000/api/citas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevaCita)
      });
      
      if (respuesta.ok) {
        const citaGuardada = await respuesta.json();
        setCitas([...citas, citaGuardada]);
        return true; 
      }
      return false;
    } catch (error) {
      console.error("Error de red:", error);
      return false;
    }
  };

  // 3. Eliminar cita (MEJORADO con alertas y validaciones)
  const eliminarCita = async (id) => {
    try {
      // Le pedimos al servidor Node que borre la cita
      const respuesta = await fetch(`http://localhost:3000/api/citas/${id}`, { 
        method: 'DELETE' 
      });
      
      if (respuesta.ok) {
        // Si el servidor confirma que la borró, la quitamos de la pantalla
        setCitas(citas.filter(c => c.id !== id));
        alert("¡Cita cancelada con éxito! ✅");
        return true;
      } else {
        // Si el servidor devuelve un error (ej. 404 o 500)
        console.error("El servidor no pudo borrar la cita");
        alert("No pudimos cancelar la cita. Verifica la conexión.");
        return false;
      }
    } catch (error) {
      // Si el servidor Node está apagado o no hay internet
      console.error("Error al eliminar:", error);
      alert("Ocurrió un error de red. Asegúrate de que el servidor esté encendido.");
      return false;
    }
  };

  // 4. Obtener el diccionario de especialidades
  const obtenerEspecialidades = async () => {
    try {
      const respuesta = await fetch('http://localhost:3000/api/especialidades');
      if (respuesta.ok) {
        const datos = await respuesta.json();
        return datos;
      }
    } catch (error) {
      console.error("Error al cargar especialidades:", error);
    }
  };

  return (
    <AppContext.Provider value={{ citas, agregarCita, eliminarCita, obtenerEspecialidades }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);