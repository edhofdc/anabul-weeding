
import React from 'react';
import { motion } from 'framer-motion';

const Gallery: React.FC = () => {
  const images = [
    { id: 1, src: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200&auto=format' },
    { id: 2, src: 'https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?q=80&w=1200&auto=format' },
    { id: 3, src: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format' },
    { id: 4, src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1200&auto=format' },
    { id: 5, src: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=1200&auto=format' },
    { id: 6, src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format' },
  ];

  return (
    <section className="py-24">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-6">Momen Lucu Kami</h2>
        <p className="text-stone-500 italic">Beberapa potret pre-wedding anabul.</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-fr">
        {images.map((img, idx) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className={`overflow-hidden rounded-2xl shadow-md ${
              idx % 3 === 0 ? 'row-span-2' : ''
            }`}
          >
            <img 
              src={img.src} 
              alt={`Gallery ${img.id}`} 
              className="w-full h-full object-cover transition-all hover:scale-110 duration-700 hover:rotate-2 cursor-pointer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
