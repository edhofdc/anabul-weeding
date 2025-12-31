
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OpeningOverlay from './components/OpeningOverlay';
import MusicPlayer from './components/MusicPlayer';
import Hero from './components/Hero';
import Couple from './components/Couple';
import Story from './components/Story';
import EventDetails from './components/EventDetails';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import RSVP from './components/RSVP';
import Gift from './components/Gift';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const coupleRef = useRef<HTMLDivElement>(null);
  const eventRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const rsvpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('to');
    if (name) {
      setGuestName(decodeURIComponent(name.replace(/\+/g, ' ')));
    }
    
    // Prevent scroll on initial load for overlay
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        // Handle autoplay blocking gracefully
      });
    }
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      const offset = 20;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full overflow-x-hidden bg-[#fbfbf2] antialiased selection:bg-sage/20">
      <audio
        ref={audioRef}
        src="https://www.bensound.com/bensound-music/bensound-love.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {!isOpen && (
          <OpeningOverlay 
            guestName={guestName} 
            onOpen={handleOpen} 
          />
        )}
      </AnimatePresence>

      {isOpen && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="pb-20 md:pb-0"
        >
          <MusicPlayer audioRef={audioRef} />
          
          <Navbar 
            onNav={(section) => {
              if (section === 'home') scrollToSection(heroRef);
              if (section === 'couple') scrollToSection(coupleRef);
              if (section === 'event') scrollToSection(eventRef);
              if (section === 'story') scrollToSection(storyRef);
              if (section === 'gallery') scrollToSection(galleryRef);
              if (section === 'rsvp') scrollToSection(rsvpRef);
            }} 
          />
          
          <div ref={heroRef}><Hero /></div>
          
          <div className="max-w-4xl mx-auto px-4 md:px-0">
            <div ref={coupleRef}><Couple /></div>
            <div ref={storyRef}><Story /></div>
            <Countdown targetDate="2025-12-31T09:00:00" />
            <div ref={eventRef}><EventDetails /></div>
            <div ref={galleryRef}><Gallery /></div>
            <Gift />
            <div ref={rsvpRef}><RSVP /></div>
            <MapSection />
          </div>
          
          <Footer />
        </motion.main>
      )}
    </div>
  );
};

export default App;
