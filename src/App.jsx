import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RoyalPalaceDoors } from './sections/RoyalPalaceDoors';
import { Hero } from './sections/Hero';
import { Announcement } from './sections/Announcement';
import { Story } from './sections/Story';
import { Saptapadi } from './sections/Saptapadi';
import { Events } from './sections/Events';
import { Countdown } from './sections/Countdown';
import { Venue } from './sections/Venue';
import { Closing } from './sections/Closing';
import { Navbar } from './components/Navbar';
import { AudioPlayer } from './components/AudioPlayer';
import { FloatingPetals, DreamyGlowParticles } from './components/Ornaments';

function App() {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [doorsUnmounted, setDoorsUnmounted] = useState(false);

  // Lock scrolling on document/body until the splash screen doors finish opening
  useEffect(() => {
    if (!doorsUnmounted) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);

      const preventScroll = () => {
        if (window.scrollY !== 0) {
          window.scrollTo(0, 0);
        }
      };
      window.addEventListener('scroll', preventScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', preventScroll);
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      };
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
    }
  }, [doorsUnmounted]);

  return (
    <div className="relative min-h-screen bg-[#FAF7F0] text-[#382C25] selection:bg-[#E8D9BE] selection:text-[#382C25]">
      {/* SECTION 01: Royal Palace Doors Entrance with Shree Ganesh Stamp */}
      {!doorsUnmounted && (
        <RoyalPalaceDoors
          isOpen={doorsOpen}
          onOpen={() => setDoorsOpen(true)}
          onAnimationComplete={() => setDoorsUnmounted(true)}
        />
      )}

      {/* Main Royal Wedding Website Experience (Locked until doors finish opening) */}
      <div 
        className={`relative w-full overflow-x-hidden ${
          !doorsUnmounted ? 'h-screen overflow-hidden' : ''
        }`}
      >
          {/* Subtle Ambient Falling Marigold & Jasmine Petals */}
          <FloatingPetals />

          {/* Dreamy Golden Fireflies & Stardust Ambient Glow */}
          <DreamyGlowParticles />

          {/* Luxury Sticky Navbar */}
          <Navbar />

          {/* Ambient Music Player (Plays automatically when hero section appears after splash screen) */}
          <AudioPlayer shouldPlay={doorsUnmounted} />

          {/* Main Website Sections */}
          <main>
            {/* Hero Experience */}
            <Hero />

            {/* Wedding Announcement & Vedic Shlokas */}
            <Announcement />

            {/* Our Story Editorial Chapters */}
            <Story />

            {/* Saptapadi: Seven Sacred Vows around the Holy Fire */}
            <Saptapadi />

            {/* Wedding Celebrations Timeline */}
            <Events />

            {/* Live Countdown to Muhurtham */}
            <Countdown />

            {/* Wedding Venue & Royal Palaces */}
            <Venue />
          </main>

          {/* Closing Experience */}
          <Closing />
        </div>
    </div>
  );
}

export default App;
