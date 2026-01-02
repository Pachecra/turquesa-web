import React from 'react';
import { Check } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'microblading',
    title: 'Microblading Hiperrealista',
    description: 'Trazos nano-finos que imitan el vello natural. Corregimos asimetrías y rellenamos espacios para unas cejas perfectas.',
    // Proxying to ensure HTTPS and optimization
    image: 'https://wsrv.nl/?url=heraldodemexico.com.mx/u/fotografias/m/2022/8/4/f895x400-552524_603684_5050.jpg&w=600&fit=cover&q=80',
  },
  {
    id: 'lashes',
    title: 'Volumen Ruso Premium',
    description: 'Diseño de abanicos artesanales para una densidad lujosa. Fibra de seda ultra-ligera que cuida tu pestaña natural.',
    image: 'https://wsrv.nl/?url=img.freepik.com/fotos-premium/cerrar-ojo-extensiones-pestanas-tratamiento-salon-belleza-2d-volumen-3d-volumen-pestanas-clasicas-volumen-ruso-megavolumen-nuevo-conjunto_217468-8229.jpg&w=600&fit=cover&q=80',
  },
  {
    id: 'lifting',
    title: 'Lifting con Keratina',
    description: 'Tratamiento fortalecedor que eleva tus pestañas desde la raíz. Incluye tinte y botox de pestañas para nutrición profunda.',
    image: 'https://wsrv.nl/?url=img.grouponcdn.com/deal/4YGG6Kovbb3yA5izvnLLu5cvRvUz/4Y-923x576/v1/t440x300.jpg&w=600&fit=cover&q=80',
  },
  {
    id: 'design',
    title: 'Diseño Visagista',
    description: 'Mapeo geométrico facial para esculpir la forma ideal de tus cejas antes de cualquier depilación o pigmentación.',
    image: 'https://wsrv.nl/?url=www.druni.es/blog/wp-content/uploads/2022/11/04-7.jpg&w=600&fit=cover&q=80',
  },
];

const Services: React.FC = () => {
  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    if ((window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/' });
    }
  };

  return (
    <section id="servicios" className="py-20 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
            Menú de <span className="text-brand-turquoise">Tratamientos</span>
          </h2>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Procedimientos de alta gama realizados por artistas certificadas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-b-4 border-transparent hover:border-brand-turquoise relative"
            >
              {/* Image Header instead of Icon */}
              <div className="h-48 overflow-hidden relative">
                 <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10"></div>
                 <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                 />
              </div>
              
              <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-3 text-center min-h-[56px] flex items-center justify-center">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-500 text-center leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex justify-center gap-2 mb-6 text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    <div className="flex items-center gap-1">
                        <Check size={12} className="text-brand-turquoise" /> Sin Dolor
                    </div>
                    <div className="flex items-center gap-1">
                        <Check size={12} className="text-brand-turquoise" /> Duradero
                    </div>
                  </div>

                  <div className="text-center">
                     <button 
                        onClick={openBooking}
                        className="text-brand-turquoise font-bold uppercase text-xs tracking-wider border-b border-brand-turquoise hover:text-brand-gold hover:border-brand-gold transition-colors pb-1"
                     >
                       Reservar Cita
                     </button>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;