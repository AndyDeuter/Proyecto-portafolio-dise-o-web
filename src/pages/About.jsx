import Timeline from '../components/Timeline';
import ProgressBar from '../components/ProgressBar';

export default function About() {
  const education = [
    {
      date: "2023 - 2025",
      title: "Universidad de Oriente - UNIVO",
      description: "Ingeniería en Desarrollo de Software"
    },
    {
      date: "2020",
      title: "Certificación Frontend",
      description: "Curso completo de React y desarrollo web moderno"
    }
  ];

  const experience = [
    {
      date: "2024 - Presente",
      title: "Estudiante - Freelance",
      description: "Desarrollo de aplicaciones web con React y Tailwind CSS"
    },
    {
      date: "2023 - 2024",
      title: "Practicante de Desarrollo Web",
      description: "Participación en proyectos de desarrollo frontend"
    }
  ];

  const skills = [
    { name: "React", level: 65 },
    { name: "JavaScript", level: 80 },
    { name: "Tailwind CSS", level: 75 },
    { name: "HTML/CSS", level: 95 },
    { name: "Git", level: 75 },
    { name: "SQL Server", level: 70 }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header con foto de perfil */}
        <div className="text-center mb-16">
          {/* Foto de perfil */}
          <div className="flex justify-center mb-6">
            <img 
              src="/perfil%20foto.jpg" 
              alt="Andy - Desarrollador Frontend" 
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-600 shadow-lg"
            />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Sobre Mí</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Estudiante de Ingeniería me gusta relacionarme mucho con las personas y el superarme.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Formación Académica</h2>
          <Timeline items={education} />
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Experiencia</h2>
          <Timeline items={experience} />
        </div>

        {/* Skills */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-8">Habilidades</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {skills.map((skill, index) => (
              <ProgressBar 
                key={index} 
                skill={skill.name} 
                percentage={skill.level} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}