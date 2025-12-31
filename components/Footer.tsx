
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 bg-stone-800 text-stone-200 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      
      <div className="relative z-10 px-4">
        <h2 className="text-4xl md:text-5xl font-cursive mb-6">Terima Kasih Hooman</h2>
        <p className="max-w-xl mx-auto mb-12 text-stone-400 italic">
          Kehadiran Anda di hari spesial ini sangat berarti bagi kami. Purr-fect!
        </p>
        
        <div className="mb-12">
          <p className="font-cursive text-3xl">Teko & Gosong</p>
        </div>

        <div className="pt-12 border-t border-white/10 text-xs tracking-widest uppercase opacity-50">
          Created with Paw-love &bull; 2025
        </div>
      </div>
    </footer>
  );
};

export default Footer;
