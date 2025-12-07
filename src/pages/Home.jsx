export default function Home() {
  const services = [
    {
      title: "Desarrollo Web",
      description: "Creación de aplicaciones web modernas y responsivas con las últimas tecnologías",
      icon: "💻"
    },
    {
      title: "UI/UX Design",
      description: "Diseño de interfaces intuitivas y atractivas centradas en la experiencia del usuario",
      icon: "🎨"
    },
    {
      title: "Optimización",
      description: "Mejora de rendimiento y SEO para maximizar la visibilidad en línea",
      icon: "⚡"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="text-center px-4">
          {/* Foto de perfil */}
          <div className="flex justify-center mb-8">
            <img 
              src="/principalphoto.jpg" 
              alt="Andy - Desarrollador Frontend" 
              className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Hola, soy Andy
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Estudiante Desarrollador Frontend | React & Tailwind CSS
          </p>
          <a 
            href="#servicios"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Ver mi trabajo
          </a>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Servicios</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}