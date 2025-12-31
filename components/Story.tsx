
import React from 'react';
import { motion } from 'framer-motion';

const Story: React.FC = () => {
  const stories = [
    { title: 'Awal Pertemuan', date: 'Maret 2021', content: 'Kami pertama kali bertemu di sebuah acara seminar kampus. Tidak ada yang menduga pertemuan itu akan berlanjut sejauh ini.' },
    { title: 'Menjalin Kedekatan', date: 'Januari 2022', content: 'Setelah sering berbincang, kami merasa memiliki banyak kesamaan visi dan misi hidup.' },
    { title: 'Lamaran', date: 'Agustus 2025', content: 'Di hadapan keluarga besar, kami memutuskan untuk mengikat janji suci menuju pernikahan.' },
  ];

  return (
    <section className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-6">Cerita Cinta</h2>
        <p className="text-stone-500 italic">Perjalanan kami hingga akhirnya bersatu.</p>
      </div>

      <div className="relative border-l-2 border-sage ml-4 md:ml-0 md:flex md:border-l-0 md:justify-between gap-4">
        {stories.map((s, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="mb-10 ml-6 md:ml-0 md:flex-1 bg-white p-6 rounded-2xl shadow-sm border border-stone-100 relative"
          >
            <div className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-sage border-4 border-white md:hidden"></div>
            <span className="text-xs font-bold text-sage uppercase tracking-widest">{s.date}</span>
            <h3 className="text-xl font-serif font-bold text-stone-700 my-2">{s.title}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{s.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Story;
