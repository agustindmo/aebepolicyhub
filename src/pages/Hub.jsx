// src/pages/Hub.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ref, onValue, push, set, remove } from 'firebase/database';
import { db, auth } from '../firebaseConfig';
import { signOut } from 'firebase/auth';
import { Plus, Trash2, LogOut, ArrowRight } from 'lucide-react';

const Hub = ({ user }) => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // Formulario simple para registrar la ruta del componente React
  const [newProject, setNewProject] = useState({
    title: '',
    subtitle: '',
    category: 'Normativa',
    route: '/proyecto/bioseguridad', // Fallback a la ruta existente
    assignedToId: 'public',
  });

  const appId = 'aebe-projects-v2';
  const projectsPath = `artifacts/${appId}/public/data/projects`;

  useEffect(() => {
    const projectsRef = ref(db, projectsPath);
    const unsubscribe = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const docs = Object.keys(data).map((key) => ({ id: key, ...data[key] }));
        setProjects(docs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } else {
        setProjects([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const newRef = push(ref(db, projectsPath));
    await set(newRef, { ...newProject, createdAt: new Date().toISOString() });
    setShowForm(false);
    setNewProject({ title: '', subtitle: '', category: 'Normativa', route: '/proyecto/bioseguridad', assignedToId: 'public' });
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (confirm('¿Eliminar acceso directo?')) await remove(ref(db, `${projectsPath}/${id}`));
  };

  const handleLogout = () => {
    signOut(auth);
  };

  const navigateToProject = (project) => {
    const targetRoute = (project.route || '').trim();
    if (!targetRoute) {
      console.warn('Proyecto sin ruta definida, usando fallback /proyecto/bioseguridad');
      navigate('/proyecto/bioseguridad');
      return;
    }
    navigate(targetRoute);
  };

  return (
    <div className="min-h-screen bg-[#051b09] text-white font-sans">
      <header className="sticky top-0 z-40 bg-[#051b09]/90 backdrop-blur-md border-b border-[#FAEFC9]/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FDBC49] rounded-full flex items-center justify-center text-[#051b09] font-serif font-bold">A</div>
          <h1 className="text-[#FAEFC9] font-serif font-bold text-lg">AEBE Hub</h1>
        </div>
        <div className="flex gap-4">
          {/* Botón de crear acceso directo */}
          <button onClick={() => setShowForm(!showForm)} className="text-[#FAEFC9] hover:text-white">
            <Plus />
          </button>
          <button onClick={handleLogout} className="text-[#FAEFC9]/50 hover:text-red-400">
            <LogOut />
          </button>
        </div>
      </header>

      {/* Formulario para registrar un nuevo JSX */}
      {showForm && (
        <div className="bg-[#0B3612] p-6 border-b border-[#FAEFC9]/10">
          <h3 className="text-[#FAEFC9] mb-4 font-bold">Registrar Nuevo Proyecto (JSX)</h3>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Título"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="bg-[#051b09] border border-[#FAEFC9]/20 p-2 text-white rounded"
            />
            <input
              placeholder="Ruta (ej: /proyecto/bioseguridad)"
              value={newProject.route}
              onChange={(e) => setNewProject({ ...newProject, route: e.target.value })}
              className="bg-[#051b09] border border-[#FAEFC9]/20 p-2 text-white rounded"
            />
            <input
              placeholder="Subtítulo corto"
              value={newProject.subtitle}
              onChange={(e) => setNewProject({ ...newProject, subtitle: e.target.value })}
              className="bg-[#051b09] border border-[#FAEFC9]/20 p-2 text-white rounded md:col-span-2"
            />
            <button type="submit" className="bg-[#FDBC49] text-[#051b09] font-bold py-2 rounded md:col-span-2">
              Registrar en Dashboard
            </button>
          </form>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => navigateToProject(project)}
              className="group cursor-pointer bg-[#0B3612] border border-[#FAEFC9]/10 rounded-2xl p-6 hover:border-[#FDBC49]/30 transition-all h-[350px] flex flex-col relative overflow-hidden"
            >
              {/* Fondo decorativo */}
              <div
                className={`absolute inset-0 opacity-20 transition-transform duration-700 group-hover:scale-110 ${
                  project.category?.includes('Fito') ? 'bg-emerald-900' : 'bg-blue-900'
                }`}
              />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-[#FAEFC9]/10 rounded-full text-[10px] font-bold text-[#FAEFC9] border border-[#FAEFC9]/20">
                    {project.category}
                  </span>
                  <button onClick={(e) => handleDelete(e, project.id)} className="text-white/20 hover:text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="mt-auto">
                  <h3 className="text-2xl font-serif font-bold text-[#FAEFC9] group-hover:text-white mb-2">{project.title}</h3>
                  <p className="text-[#FAEFC9]/60 text-sm line-clamp-2 mb-4">{project.subtitle}</p>
                  <div className="flex items-center gap-2 text-[#FDBC49] text-sm font-bold group-hover:translate-x-2 transition-transform">
                    Ver Proyecto <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Hub;
