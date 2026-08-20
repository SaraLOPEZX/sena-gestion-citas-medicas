import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './AppContext'; 

// --- IMPORTACIONES DE LA VISTA PACIENTES ---
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Panel from './pages/Panel';
import AgendarCita from './pages/AgendarCita';
import MisCitas from './pages/MisCitas';
import MiPerfil from './pages/MiPerfil';
import Resultados from './pages/Resultados';

// --- IMPORTACIONES DE LA VISTA ADMINISTRADOR (SaaS) ---
import AdminDashboard from './pages/AdminDashboard';
import GestorMedicos from './pages/GestorMedicos';
import ConfiguracionEPS from './pages/ConfiguracionEPS';
import Pacientes from './pages/Pacientes';

function App() {
  return (
    <AppProvider> 
      <BrowserRouter>
        <Routes>
          
          {/* 1. RUTA PRINCIPAL (Landing Page) */}
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          
          {/* 2. RUTAS DEL PACIENTE */}
          <Route path="/panel" element={<Panel />} />
          <Route path="/agendar" element={<AgendarCita />} />
          <Route path="/miscitas" element={<MisCitas />} />
          <Route path="/perfil" element={<MiPerfil />} />
          <Route path="/resultados" element={<Resultados />} />
          <Route path="/pacientes" element={<Pacientes />} />
          
          {/* 3. RUTAS DEL ADMINISTRADOR (Tenant/EPS) */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/gestor-medicos" element={<GestorMedicos />} />
          <Route path="/configuracion" element={<ConfiguracionEPS />} />
          
          {/* 4. RED DE SEGURIDAD (Catch-all) 
              Si alguien inventa una ruta (ej: /pepito), lo devuelve al Inicio */}
          <Route path="*" element={<Navigate to="/" />} />
          
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;