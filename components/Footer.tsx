import React from 'react';
import { Instagram, Facebook, Star } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-brand-turquoise flex items-center justify-center text-white">
                    <Star size={16} fill="currentColor" />
                 </div>
                 <span className="font-serif text-2xl font-bold tracking-wider text-white">
                   TURQUESA
                 </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Especialistas en resaltar tu belleza natural a través del diseño de cejas y pestañas. Calidad, seguridad y arte en cada mirada.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-turquoise transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-turquoise transition-colors"><Facebook size={24} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-brand-turquoise">Enlaces Rápidos</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#galeria" className="hover:text-white transition-colors">Galería</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Agendar Cita</a></li>
            </ul>
          </div>

          {/* Legal/Hours */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-brand-turquoise">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
            </ul>
            <p className="mt-6 text-xs text-gray-600">
              © {new Date().getFullYear()} Turquesa Cejas & Pestañas. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
