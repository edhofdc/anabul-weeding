
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" 
          alt="Cat Wedding" 
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center text-white px-4"
      >
        <p className="tracking-[0.3em] uppercase text-sm mb-4 font-light">The Paw-dding Of</p>
        <h1 className="text-7xl md:text-9xl font-cursive mb-6 drop-shadow-lg">Teko & Gosong</h1>
        <p className="text-xl md:text-2xl font-serif italic mb-8 border-y border-white/30 py-4 inline-block px-12">
          31 Desember 2025
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
