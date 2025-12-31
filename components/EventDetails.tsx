
import React from 'react';
import { motion } from 'framer-motion';

const EventDetails: React.FC = () => {
  const cardVariants = {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    transition: { duration: 0.8 }
  };

  return (
    <section className="py-24">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Akad Nikah */}
        <motion.div 
          {...cardVariants}
          className="bg-white p-12 rounded-3xl shadow-xl text-center border-t-8 border-stone-600"
        >
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-8 text-stone-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
          </div>
          <h3 className="text-3xl font-serif font-bold text-stone-700 mb-6 italic">Akad Nikah</h3>
          <div className="space-y-4 text-stone-600">
            <p className="font-semibold text-stone-800">Minggu, 31 Desember 2025</p>
            <p>Pukul 08.00 - 10.00 WIB</p>
            <p className="pt-4 font-medium italic">Bertempat di:</p>
            <p>Masjid Agung Bandung<br />Jl. Asia Afrika, Bandung, Jawa Barat</p>
          </div>
        </motion.div>

        {/* Resepsi */}
        <motion.div 
          {...cardVariants}
          transition={{ ...cardVariants.transition, delay: 0.2 }}
          className="bg-white p-12 rounded-3xl shadow-xl text-center border-t-8 border-stone-300"
        >
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-8 text-stone-600">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <h3 className="text-3xl font-serif font-bold text-stone-700 mb-6 italic">Resepsi</h3>
          <div className="space-y-4 text-stone-600">
            <p className="font-semibold text-stone-800">Minggu, 31 Desember 2025</p>
            <p>Pukul 11.00 - 14.00 WIB</p>
            <p className="pt-4 font-medium italic">Bertempat di:</p>
            <p>Ballroom Hotel Savoy Homann<br />Jl. Asia Afrika No.112, Bandung</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
