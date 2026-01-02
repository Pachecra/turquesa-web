import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const reviews: Testimonial[] = [
  {
    id: '1',
    name: 'Carolina M.',
    rating: 5,
    text: "Increíble el cambio. Nathaly es una artista, mis cejas quedaron súper naturales. El lugar es hermoso y muy limpio.",
    date: 'Hace 2 semanas'
  },
  {
    id: '2',
    name: 'Valentina R.',
    rating: 5,
    text: "Llevo 6 meses haciéndome las pestañas aquí y no las cambio por nada. Duran muchísimo y no pesan. ¡Recomendadísimo!",
    date: 'Hace 1 mes'
  },
  {
    id: '3',
    name: 'Andrea S.',
    rating: 5,
    text: "La atención es 10/10. Me explicaron todo el proceso del microblading y me sentí muy segura. El resultado superó mis expectativas.",
    date: 'Hace 3 días'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark text-white relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-turquoise opacity-5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold opacity-5 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-xl">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                Lo que dicen nuestras <span className="text-brand-turquoise">Clientes</span>
                </h2>
                <div className="flex items-center gap-2">
                    <span className="text-brand-gold font-bold text-2xl">4.9</span>
                    <div className="flex text-brand-gold">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="currentColor" />)}
                    </div>
                    <span className="text-gray-400 ml-2 text-sm">en Google Reviews</span>
                </div>
            </div>
            
            <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="hidden md:block border border-white/20 hover:border-brand-turquoise hover:text-brand-turquoise px-6 py-2 rounded-full transition-all text-sm uppercase tracking-wider"
            >
                Ver todas las reseñas
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 relative">
              <Quote className="absolute top-6 right-6 text-brand-turquoise opacity-20" size={48} />
              <div className="flex text-brand-gold mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex justify-between items-end border-t border-white/10 pt-4">
                <span className="font-bold text-white font-serif tracking-wide">{review.name}</span>
                <span className="text-xs text-brand-turquoise">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a 
                href="https://maps.google.com" 
                className="inline-block border border-white/20 hover:border-brand-turquoise hover:text-brand-turquoise px-6 py-2 rounded-full transition-all text-sm uppercase tracking-wider"
            >
                Ver todas las reseñas
            </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
