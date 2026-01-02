import React from 'react';
import { GalleryItem } from '../types';

const images: GalleryItem[] = [
  {
    id: '1',
    src: 'https://wsrv.nl/?url=estefania-ariza.com/wp-content/uploads/2021/09/estefania-ariza-microblading-20.jpg&w=800&fit=cover&q=80',
    category: 'Microblading',
    alt: 'Transformación de Cejas 3D'
  },
  {
    id: '2',
    src: 'https://wsrv.nl/?url=sierrabeautymarkstudio.com/wp-content/uploads/2022/06/Microblading-Foto-1_1000.jpg&w=800&fit=cover&q=80',
    category: 'Diseño Visagista',
    alt: 'Cejas Pelo a Pelo'
  },
  {
    id: '3',
    src: 'https://wsrv.nl/?url=estefania-ariza.com/wp-content/uploads/2021/09/estefania-ariza-microblading-2.jpg&w=800&fit=cover&q=80',
    category: 'Cicatrización Perfecta',
    alt: 'Resultado Natural'
  }
];

const Gallery: React.FC = () => {
  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <span className="text-brand-turquoise font-bold uppercase tracking-widest text-sm block mb-2">
              Resultados Reales
            </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark">
            Galería de <span className="text-brand-gold italic">Transformaciones</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer shadow-md">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-turquoise text-sm font-bold uppercase tracking-wider mb-1">
                  {img.category}
                </span>
                <h3 className="text-white font-serif text-xl">{img.alt}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
             <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center text-brand-dark hover:text-brand-turquoise font-bold uppercase tracking-wider transition-colors border-b-2 border-brand-dark hover:border-brand-turquoise pb-1">
                Ver más en Instagram
             </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;