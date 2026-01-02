import React, { useState, useEffect } from 'react';
import { Menu, X, Star } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if ((window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/' });
    }
  };

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Tratamientos', href: '#servicios' },
    { name: 'Resultados', href: '#galeria' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Ubicación', href: '#contacto' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-brand-turquoise flex items-center justify-center text-white">
                <Star size={16} fill="currentColor" />
             </div>
             <span className={`font-serif text-2xl font-bold tracking-wider ${scrolled ? 'text-brand-dark' : 'text-brand-dark md:text-white'}`}>
               TURQUESA
             </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans font-medium text-sm uppercase tracking-widest hover:text-brand-turquoise transition-colors ${
                  scrolled ? 'text-brand-dark' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={openBooking}
              className="bg-brand-turquoise hover:bg-teal-400 text-white px-6 py-2 rounded-full font-bold uppercase text-xs tracking-wider transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
            >
              Agendar Cita
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`text-brand-dark hover:text-brand-turquoise focus:outline-none`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} className={scrolled ? 'text-brand-dark' : 'text-brand-dark md:text-white'} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 visible max-h-screen' : 'opacity-0 invisible max-h-0'
        } overflow-hidden`}
      >
        <div className="px-4 pt-2 pb-8 space-y-4 flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-brand-dark hover:text-brand-turquoise font-medium text-lg uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={openBooking}
            className="w-full text-center bg-brand-turquoise text-white px-6 py-3 rounded-md font-bold uppercase tracking-wider shadow-md mt-4"
          >
            Agendar Cita Ahora
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;