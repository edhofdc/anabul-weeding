
import React from 'react';
import { motion } from 'framer-motion';

const MapSection: React.FC = () => {
  return (
    <section className="py-24">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-4">Lokasi Acara</h2>
        <p className="text-stone-500 max-w-lg mx-auto italic mb-8">
          Klik tombol di bawah ini untuk melihat petunjuk arah menggunakan Google Maps.
        </p>
        
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-96 mb-8 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8351854924296!2d107.61057481477287!3d-6.911477795006096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6471e4a30e5%3A0xf6339178822f3068!2sHotel%20Savoy%20Homann!5e0!3m2!1sid!2sid!4v1654400000000!5m2!1sid!2sid" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <a 
          href="https://goo.gl/maps/YourMapLinkHere" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 bg-white text-stone-700 font-bold rounded-full shadow-lg hover:bg-stone-50 transition-all transform hover:-translate-y-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          Petunjuk Arah
        </a>
      </motion.div>
    </section>
  );
};

export default MapSection;
