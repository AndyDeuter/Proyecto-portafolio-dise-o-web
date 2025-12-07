import { useState } from 'react';
import Modal from '../components/Modal';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-commerce Website",
      description: "Tienda online moderna con carrito de compras",
      fullDescription: "Aplicación de e-commerce completa desarrollada con React y Tailwind CSS. Incluye sistema de carrito, filtros de productos, y proceso de checkout.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://ejemplo.com",
      githubUrl: "https://github.com/usuario/proyecto"
    },
    {
      id: 2,
      title: "Desarrollo de Mods de Juegos",
      description: "Desarrollo de mods de juegos que me gustan para darles una nueva experiencia",
      fullDescription: "Desarrollo de modificaciones personalizadas para videojuegos, mejorando la jugabilidad y añadiendo nuevas características que enriquecen la experiencia del usuario.",
      image: "/proyectPhoto.jpg",
      technologies: ["JavaScript", "Python"],
      liveUrl: "https://ejemplo.com",
      githubUrl: "https://github.com/usuario/proyecto"
    },
    {
      id: 3,
      title: "Portfolio Personal",
      description: "Sitio web personal responsivo",
      fullDescription: "Portafolio profesional completamente responsivo diseñado para mostrar proyectos y habilidades.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500",
      technologies: ["React", "Tailwind CSS", "Vite"],
      liveUrl: "https://ejemplo.com",
      githubUrl: "https://github.com/usuario/proyecto"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Mis Proyectos</h1>
        <p className="text-center text-gray-600 mb-12">
          Explora algunos de mis trabajos recientes
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Ver detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <Modal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}