
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  targetDate: string;
}

const Countdown: React.FC<Props> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-white/80 backdrop-blur-md rounded-2xl p-4 md:p-8 w-24 md:w-32 shadow-lg border border-stone-100">
      <span className="text-3xl md:text-5xl font-bold text-stone-700 mb-1">{value}</span>
      <span className="text-xs uppercase tracking-widest text-stone-500 font-medium">{label}</span>
    </div>
  );

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center"
      >
        <h2 className="text-3xl font-serif text-stone-700 mb-12 italic">Menuju Hari Bahagia</h2>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          <Item value={timeLeft.days} label="Hari" />
          <Item value={timeLeft.hours} label="Jam" />
          <Item value={timeLeft.minutes} label="Menit" />
          <Item value={timeLeft.seconds} label="Detik" />
        </div>
      </motion.div>
    </section>
  );
};

export default Countdown;
