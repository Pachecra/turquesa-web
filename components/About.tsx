import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="nosotros" className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side - Strict Macro Aesthetic */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
               {/* Updated to max quality: w=1536 (native width) and q=100 (max quality) */}
               <img 
                 src="https://wsrv.nl/?url=turquesacejasypestanas.co/wp-content/uploads/2024/08/WhatsApp-Image-2024-07-25-at-15.55.55-1536x1026.jpeg&w=1536&q=100&output=jpg" 
                 alt="Nathaly Medina - Master Artist" 
                 className="w-full h-full object-cover object-center transform scale-110 hover:scale-100 transition-transform duration-700"
               />
               <div className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-md p-6 border-t-4 border-brand-turquoise">
                   <h3 className="font-serif text-2xl font-bold text-brand-dark">Nathaly Medina</h3>
                   <p className="text-brand-gold font-bold tracking-wide text-sm uppercase">Master Artist</p>
               </div>
            </div>
            {/* Decoration */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full z-[-1]"></div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-turquoise/10 rounded-full z-[-1]"></div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <div className="mb-6">
                <span className="text-brand-turquoise font-bold uppercase tracking-widest text-sm">
                  La Excelencia Técnica
                </span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mt-2 mb-6">
                    Precisión, Arte & <br/>
                    <span className="italic text-brand-gold">Seguridad Clínica</span>
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    En <strong>Turquesa</strong>, nos alejamos de la belleza convencional. Nos especializamos exclusivamente en la arquitectura de la mirada. Cada trazo de microblading es calculado según la morfología única de tu rostro.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Tu seguridad es innegociable. Operamos con <strong>protocolos de higiene de grado médico</strong>, utilizamos agujas desechables de un solo uso y pigmentos orgánicos certificados internacionalmente que no cambian de color con el tiempo.
                </p>
            </div>

            <div className="space-y-4 mb-10">
                {[
                    'Diseño Visagista: Geometría facial personalizada.',
                    'Higiene Grado Médico: Esterilización hospitalaria.',
                    'Pigmentos Premium: Sin tonos rojos ni azules.',
                    'Técnica Indolora: Anestésicos tópicos de alta gama.'
                ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="text-brand-turquoise flex-shrink-0 mt-1" size={20} />
                        <span className="text-brand-dark font-medium">{item}</span>
                    </div>
                ))}
            </div>

            <a
              href="#contacto"
              className="inline-block bg-brand-dark text-white hover:bg-brand-turquoise px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all shadow-lg"
            >
              Conoce el Estudio
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;