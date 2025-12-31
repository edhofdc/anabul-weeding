
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Gift: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const bankAccounts = [
    { name: 'Hooman Teko (BCA)', bank: 'BCA', account: '1234567890' },
    { name: 'Hooman Gosong (Mandiri)', bank: 'Mandiri', account: '0987654321' },
  ];

  const handleCopy = (acc: string) => {
    navigator.clipboard.writeText(acc);
    setCopied(acc);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="py-24 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-stone-100"
      >
        <h2 className="text-4xl md:text-5xl font-cursive text-stone-700 mb-6">Gift for Anabul</h2>
        <p className="text-stone-500 italic mb-12 max-w-md mx-auto">
          Jika ingin memberikan kado berupa wetfood atau mainan untuk Teko & Gosong, hooman kami siap menerimanya melalui:
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {bankAccounts.map((acc, idx) => (
            <div key={idx} className="bg-stone-50 p-8 rounded-3xl border border-stone-200 text-center">
              <p className="text-lg font-bold text-stone-800 mb-1">{acc.bank}</p>
              <p className="text-2xl font-serif font-bold text-stone-700 mb-4">{acc.account}</p>
              <p className="text-stone-500 text-sm mb-6">a/n {acc.name}</p>
              <button 
                onClick={() => handleCopy(acc.account)}
                className="flex items-center gap-2 mx-auto px-6 py-2 bg-sage text-white rounded-full text-sm font-bold shadow-md hover:bg-opacity-90 transition-all"
              >
                {copied === acc.account ? "Berhasil Disalin" : "Salin No. Rekening"}
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Gift;
