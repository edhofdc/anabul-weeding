
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RSVP: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    guests: 1,
    status: 'hadir',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [wishes] = useState([
    { name: 'Andi & Keluarga', message: 'Selamat ya Yani & Fachri! Semoga menjadi keluarga sakinah mawaddah warahmah.', time: '2 jam lalu' },
    { name: 'Siska Amelia', message: 'Happy Wedding guys! Lancar jaya acaranya ya.', time: '5 jam lalu' },
    { name: 'Budi Santoso', message: 'Semoga berbahagia selamanya, amin.', time: '1 hari lalu' }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24">
      <div className="bg-white border border-stone-100 rounded-[3rem] p-8 md:p-16 shadow-xl relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-6">RSVP & Ucapan</h2>
            <p className="text-stone-500 italic">Konfirmasi kehadiran Anda dan berikan doa restu.</p>
          </div>
          
          {submitted ? (
            <motion.div animate={{ scale: 1, opacity: 1 }} className="text-center p-12 bg-stone-50 rounded-3xl">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Terima Kasih!</h3>
              <p className="text-stone-600">Pesan Anda telah kami simpan.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input 
                type="text" required value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-sage outline-none transition-all shadow-sm"
                placeholder="Nama Lengkap Anda"
              />
              <div className="grid grid-cols-2 gap-4">
                <select 
                  value={formData.guests}
                  onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                  className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 outline-none shadow-sm"
                >
                  {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Orang</option>)}
                </select>
                <select 
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as any})}
                  className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 outline-none shadow-sm"
                >
                  <option value="hadir">Hadir</option>
                  <option value="tidak_hadir">Tidak Hadir</option>
                </select>
              </div>
              <textarea 
                rows={4} value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-sage outline-none transition-all shadow-sm"
                placeholder="Tulis ucapan & doa restu..."
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-sage text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
              >
                Kirim Konfirmasi
              </button>
            </form>
          )}

          <div className="mt-20">
            <h3 className="text-xl font-serif font-bold text-stone-700 mb-8 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-sage">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
              </svg>
              Doa & Harapan ({wishes.length})
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 no-scrollbar">
              {wishes.map((w, idx) => (
                <div key={idx} className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                  <p className="font-bold text-stone-800 text-sm mb-1">{w.name}</p>
                  <p className="text-stone-600 text-sm italic mb-2">"{w.message}"</p>
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest">{w.time}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVP;
