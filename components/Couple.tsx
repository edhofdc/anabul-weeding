
import React from 'react';
import { motion } from 'framer-motion';

const Couple: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <section className="py-24 text-center">
      <motion.div {...fadeInUp} className="mb-16">
        <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-6">Mempelai Anabul</h2>
        <p className="text-stone-500 italic max-w-lg mx-auto leading-relaxed">
          "Meow meow purr purr, meow meow meow. (Kami telah menemukan belahan jiwa yang tepat untuk saling berbagi wetfood selamanya)."
          <br />
          <span className="font-semibold block mt-2 text-stone-600">— Cat Manifesto</span>
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Bride: Gosong */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-xl mb-8 relative">
            <img 
              src="https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=800&auto=format&fit=crop" 
              alt="Mempelai Gosong" 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
              loading="lazy"
            />
          </div>
          <h3 className="text-4xl font-cursive text-stone-700 mb-2">Gosong</h3>
          <p className="text-stone-600 font-serif italic mb-4 text-sm">Anabul manis dari</p>
          <p className="font-semibold text-stone-800 tracking-wide">Hooman Tersayang di Bandung</p>
        </motion.div>

        {/* Groom: Teko */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-xl mb-8 relative">
            <img 
              src="https://cdn.hellosehat.com/wp-content/uploads/2023/10/fbc2110d-black-cat-with-green-eyes-resting-grass_181624-30967.jpg?w=750&q=100" 
              alt="Mempelai Teko" 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
              loading="lazy"
            />
          </div>
          <h3 className="text-4xl font-cursive text-stone-700 mb-2">Teko</h3>
          <p className="text-stone-600 font-serif italic mb-4 text-sm">Anabul gagah dari</p>
          <p className="font-semibold text-stone-800 tracking-wide">Hooman Baik di Jakarta</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Couple;
