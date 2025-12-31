
import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  guestName: string;
  onOpen: () => void;
}

// Komponen Ornamen Bunga SVG (Stabil & Ringan)
const FloralOrnament = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 200 200" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M20 20C60 20 100 60 100 100C100 140 140 180 180 180" 
      stroke="#8ba88e" 
      strokeWidth="2" 
      strokeLinecap="round"
      opacity="0.6"
    />
    <circle cx="100" cy="100" r="3" fill="#8ba88e" opacity="0.4" />
    <path 
      d="M40 20Q60 40 40 60Q20 40 40 20" 
      fill="#8ba88e" 
      opacity="0.3"
    />
    <path 
      d="M160 140Q180 160 160 180Q140 160 160 140" 
      fill="#8ba88e" 
      opacity="0.3" 
    />
    <path 
      d="M100 40C110 60 90 80 100 100C110 120 90 140 100 160" 
      stroke="#8ba88e" 
      strokeWidth="1" 
      strokeDasharray="4 4" 
      opacity="0.2"
    />
  </svg>
);

const OpeningOverlay: React.FC<Props> = ({ guestName, onOpen }) => {
  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fbfbf2] text-stone-800 p-6 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      
      {/* Ornamen Pengganti yang Rusak (Sudut Atas Kiri) */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-60 floral-float">
        <FloralOrnament className="w-full h-full" />
      </div>

      {/* Ornamen Pengganti yang Rusak (Sudut Bawah Kanan) */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-60 floral-float rotate-180">
        <FloralOrnament className="w-full h-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="z-10 text-center space-y-8"
      >
        <div className="space-y-4">
          <p className="tracking-[0.4em] uppercase text-xs md:text-sm font-medium text-stone-500 mb-8">Paw-some Wedding Invitation</p>
          <div className="relative inline-block">
             <h1 className="text-7xl md:text-9xl font-cursive text-sage relative z-10">Teko & Gosong</h1>
             <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-10 scale-150">
               <svg width="200" height="200" viewBox="0 0 100 100" fill="#8ba88e">
                 <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 90C27.9 90 10 72.1 10 50S27.9 10 50 10s40 17.9 40 40-17.9 40-40 40z"/>
               </svg>
             </div>
          </div>
        </div>

        <div className="space-y-4 pt-10">
          <p className="text-stone-400 font-serif italic">Kepada Yth. Bapak/Ibu/Hooman</p>
          <div className="bg-stone-100/50 backdrop-blur-sm px-10 py-4 rounded-2xl border border-stone-200 inline-block">
            <h2 className="text-2xl font-bold font-serif text-stone-700">{guestName}</h2>
          </div>
          <p className="text-stone-500 max-w-xs mx-auto text-sm leading-relaxed mt-4">
            Meow! Kami mengundang Anda untuk merayakan hari bersatunya dua ekor anabul kesayangan.
          </p>
        </div>

        <button
          onClick={onOpen}
          className="mt-8 px-10 py-4 bg-sage text-white rounded-full hover:shadow-2xl transition-all shadow-xl flex items-center gap-3 mx-auto group"
        >
          <span className="font-bold tracking-widest uppercase text-sm">Buka Undangan 🐾</span>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default OpeningOverlay;
