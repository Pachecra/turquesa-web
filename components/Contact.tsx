import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('success');
    };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
            Visita Nuestro <span className="text-brand-turquoise">Estudio</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Ubicados en el corazón de Ibagué. Tu transformación comienza aquí.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          
          {/* Contact Form */}
          <div className="p-8 md:p-12">
            <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6">Envíanos un mensaje</h3>
            
            {formStatus === 'success' ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center h-full flex flex-col justify-center items-center">
                    <h4 className="font-bold text-xl mb-2">¡Mensaje Enviado!</h4>
                    <p>Gracias por contactarnos. Te responderemos a la brevedad.</p>
                    <button onClick={() => setFormStatus('idle')} className="mt-4 text-sm underline text-brand-turquoise">Enviar otro mensaje</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">Nombre Completo</label>
                    <input type="text" id="name" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-turquoise focus:ring-1 focus:ring-brand-turquoise transition-all" placeholder="Tu nombre" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">Teléfono</label>
                        <input type="tel" id="phone" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-turquoise focus:ring-1 focus:ring-brand-turquoise transition-all" placeholder="+57 300..." />
                    </div>
                    <div>
                        <label htmlFor="service" className="block text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">Servicio</label>
                        <select id="service" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-turquoise focus:ring-1 focus:ring-brand-turquoise transition-all">
                            <option>Microblading 3D</option>
                            <option>Pestañas Volumen Ruso</option>
                            <option>Lifting de Pestañas</option>
                            <option>Diseño de Cejas</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">Mensaje</label>
                    <textarea id="message" rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-turquoise focus:ring-1 focus:ring-brand-turquoise transition-all" placeholder="Cuéntanos tus dudas..."></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-turquoise hover:bg-teal-400 text-white font-bold py-4 rounded-lg uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    <Send size={18} />
                    Enviar Solicitud
                </button>
                </form>
            )}
          </div>

          {/* Map Side */}
          <div className="bg-brand-dark text-white p-0 relative flex flex-col h-full">
             <div className="p-8 md:p-12 pb-6">
                 <div className="space-y-6">
                     <div className="flex items-start gap-4">
                         <div className="bg-white/10 p-3 rounded-full">
                             <MapPin className="text-brand-turquoise" size={24} />
                         </div>
                         <div>
                             <h4 className="font-bold text-lg mb-1">Dirección</h4>
                             <p className="text-gray-300">Calle 60 #7-15, Local 3<br/>Ibagué, Tolima</p>
                         </div>
                     </div>
                 </div>
             </div>

             {/* Interactive Google Map with fixed height */}
             <div className="w-full h-[400px] rounded-lg shadow-inner overflow-hidden relative border-t-4 border-brand-turquoise">
                <iframe 
                    src="https://www.google.com/maps?q=Calle+60+%237-15%2C+Ibagu%C3%A9%2C+Colombia&output=embed"
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    className="absolute inset-0"
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
                
                {/* Mobile 'Get Directions' overlay button */}
                <div className="absolute bottom-4 left-0 w-full flex justify-center pointer-events-none">
                     <a 
                        href="https://www.google.com/maps/dir//Calle+60+%237-15,+Ibagu%C3%A9" 
                        target="_blank" 
                        rel="noreferrer"
                        className="pointer-events-auto bg-brand-gold hover:bg-yellow-500 text-brand-dark font-bold py-2 px-6 rounded-full shadow-xl flex items-center gap-2 transition-transform hover:scale-105"
                     >
                        <ExternalLink size={16} />
                        Cómo llegar
                     </a>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;