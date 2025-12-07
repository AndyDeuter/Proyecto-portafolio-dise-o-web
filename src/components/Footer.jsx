export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Columna 1 */}
          <div>
            <h3 className="text-xl font-bold mb-4">Mi Portafolio</h3>
            <p className="text-gray-400">
              Desarrollador Frontend apasionado por crear experiencias web modernas y funcionales.
            </p>
          </div>

          {/* Columna 2 */}
          <div>
            <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/portfolio" className="text-gray-400 hover:text-white transition">Portafolio</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition">Sobre mí</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3 */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📧 Andydeuter2021@gmail.com</li>
              <li>📱 +503 7591 2003</li>
              <li>📍 San Miguel, El Salvador</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2024 Mi Portafolio. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}