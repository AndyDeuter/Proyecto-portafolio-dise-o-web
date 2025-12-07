// components/Hero.jsx
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hola, soy [Tu Nombre]
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Desarrollador Frontend especializado en React y Tailwind CSS
        </p>
        <button className="bg-white text-primary px-8 py-3 rounded-full hover:bg-gray-100 transition">
          Ver mi trabajo
        </button>
      </div>
    </section>
  );
}