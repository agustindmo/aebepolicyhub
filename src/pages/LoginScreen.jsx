// src/pages/LoginScreen.jsx
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { ref, get } from 'firebase/database';
import { auth, db } from '../firebaseConfig'; // Ajusta la ruta

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // 1. Auth básico
      await signInWithEmailAndPassword(auth, email, password);
      // El cambio de estado en App.jsx detectará el login y redirigirá
    } catch (err) {
      console.error(err);
      // Fallback a DB manual si Auth falla (para tu usuario admin creado manualmente)
      const usersRef = ref(db, 'artifacts/aebe-projects-v2/public/data/users');
      const snap = await get(usersRef);
      if (snap.exists()) {
        const users = Object.values(snap.val());
        const manualUser = users.find(u => u.username === email && u.password === password);
        if (manualUser) {
           // Aquí necesitarías una forma de "simular" auth si usas DB manual, 
           // pero idealmente deberías crear el usuario en Firebase Auth.
           // Para este ejemplo, mostramos error si no está en Auth.
           setError("Usuario encontrado en DB pero no en Auth. Por favor crea el usuario en Firebase Authentication.");
        } else {
           setError("Credenciales inválidas.");
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#051b09] flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="bg-[#0B3612] p-8 rounded-2xl border border-[#FAEFC9]/10 w-full max-w-md">
        <h1 className="text-2xl font-serif text-[#FAEFC9] mb-6 text-center">AEBE Acceso</h1>
        <input 
            type="text" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder="Usuario / Email" 
            className="w-full mb-4 p-3 rounded bg-[#051b09] text-white border border-[#FAEFC9]/20"
        />
        <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            placeholder="Contraseña" 
            className="w-full mb-6 p-3 rounded bg-[#051b09] text-white border border-[#FAEFC9]/20"
        />
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <button type="submit" className="w-full bg-[#FAEFC9] text-[#051b09] font-bold p-3 rounded hover:bg-white transition">
            Ingresar
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;