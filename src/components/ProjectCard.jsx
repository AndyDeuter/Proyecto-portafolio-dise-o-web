// components/ProjectCard.jsx
import { useState } from 'react';
import Modal from './Modal';

export default function ProjectCard({ project }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-600 mb-4">{project.description}</p>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition"
          >
            Ver detalles
          </button>
        </div>
      </div>

      {showModal && (
        <Modal project={project} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}