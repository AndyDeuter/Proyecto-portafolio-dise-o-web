import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition">
            Mi Portafolio
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`transition ${
                isActive('/') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/portfolio" 
              className={`transition ${
                isActive('/portfolio') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Portafolio
            </Link>
            <Link 
              to="/about" 
              className={`transition ${
                isActive('/about') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Sobre mí
            </Link>
            <Link 
              to="/contact" 
              className={`transition ${
                isActive('/contact') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Contacto
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-blue-600 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <Link 
              to="/" 
              className={`block py-2 px-4 rounded ${
                isActive('/') ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/portfolio" 
              className={`block py-2 px-4 rounded ${
                isActive('/portfolio') ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Portafolio
            </Link>
            <Link 
              to="/about" 
              className={`block py-2 px-4 rounded ${
                isActive('/about') ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Sobre mí
            </Link>
            <Link 
              to="/contact" 
              className={`block py-2 px-4 rounded ${
                isActive('/contact') ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contacto
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}