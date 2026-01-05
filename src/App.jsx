// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';

// Importamos las páginas
import LoginScreen from './pages/LoginScreen';
import Hub from './pages/Hub';

// Importamos los Proyectos (Aquí irás agregando los nuevos)
import ProyectoBioseguridad from './projects/ProyectoBioseguridad';
// import ProyectoLaboral from './projects/ProyectoLaboral'; // Ejemplo futuro

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // Aquí podrías enriquecer el usuario con datos de DB si es necesario
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="bg-[#051b09] min-h-screen text-white flex items-center justify-center">Cargando AEBE Hub...</div>;

  return (
    <Router>
      <Routes>
        {/* Ruta de Login */}
        <Route path="/login" element={!user ? <LoginScreen /> : <Navigate to="/" />} />

        {/* Ruta Principal (Hub) - Protegida */}
        <Route path="/" element={user ? <Hub user={user} /> : <Navigate to="/login" />} />

        {/* --- RUTAS DE PROYECTOS ESPECÍFICOS --- */}
        {/* Cada vez que crees un jsx nuevo, agregas una línea aquí */}
        
        <Route path="/proyecto/bioseguridad" element={user ? <ProyectoBioseguridad /> : <Navigate to="/login" />} />
        
        {/* <Route path="/proyecto/laboral-2025" element={user ? <ProyectoLaboral /> : <Navigate to="/login" />} /> */}

      </Routes>
    </Router>
  );
};

export default App;
