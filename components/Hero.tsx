import React from 'react';
import { Calendar, Eye } from 'lucide-react';

const Hero: React.FC = () => {
  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    if ((window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/' });
    }
  };

  return (
    <div id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Using wsrv.nl to proxy the HTTP image to HTTPS and resize/optimize it */}
        <img
          src="https://wsrv.nl/?url=www.thebeautycabin.biz/wp-content/uploads/2018/02/HD-Brows-Microblading_pricelist.jpg&w=1920&fit=cover&q=80" 
          alt="Microblading hiperrealista y pestañas de lujo"
          className="w-full h-full object-cover object-center"
        />
        {/* Stronger gradient overlay to ensure text readability over the detailed background */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
        <div className="max-w-2xl text-left">
          <div className="flex items-center gap-2 mb-4 animate-fade-in-up">
            <span className="h-[2px] w-12 bg-brand-turquoise"></span>
            <span className="text-brand-turquoise font-bold uppercase tracking-widest text-sm">
              Especialistas en Miradas
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 shadow-sm drop-shadow-lg">
            Microblading <br/>
            <span className="text-brand-turquoise italic">Hiperrealista</span> & <br/>
            Pestañas de Lujo.
          </h1>

          <p className="text-lg md:text-xl text-gray-100 mb-8 font-light leading-relaxed max-w-lg border-l-4 border-brand-gold pl-4 drop-shadow-md bg-brand-dark/30 p-2 rounded-r-lg backdrop-blur-sm">
            Diseño de miradas con precisión milimétrica. Higiene de grado médico, pigmentos premium y técnicas avanzadas para resultados que transforman tu rostro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={openBooking}
              className="group flex items-center justify-center gap-2 bg-brand-turquoise text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all hover:bg-white hover:text-brand-turquoise shadow-[0_0_20px_rgba(64,224,208,0.5)] cursor-pointer"
            >
              <Calendar size={20} />
              <span>Agendar Cita</span>
            </button>
            
            <a
              href="#servicios"
              className="flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-brand-dark transition-all backdrop-blur-sm shadow-lg"
            >
              <Eye size={20} />
              <span>Ver Tratamientos</span>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};

export default Hero;