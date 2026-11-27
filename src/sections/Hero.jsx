import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { 
  HangingToran,
  SideGarland,
  FrameDiya,
  RoyalPeacock,
  AuspiciousParrots 
} from '../components/Ornaments';
import { Calendar, MapPin } from 'lucide-react';

export const Hero = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-center items-center pt-20 pb-8 px-4 sm:px-8 lg:px-12 overflow-hidden bg-[#FAF7F0] select-none"
    >
      {/* Hanging Jasmine, Marigold & Bell Garlands (Far Left & Right Margins) */}
      <div className="absolute top-0 bottom-0 left-1 sm:left-3 z-20 pointer-events-none hidden md:block">
        <SideGarland className="h-full w-5 text-gold" />
      </div>
      <div className="absolute top-0 bottom-0 right-1 sm:right-3 z-20 pointer-events-none hidden md:block">
        <SideGarland className="h-full w-5 text-gold" />
      </div>

      {/* Top Suspended Mango Leaf, Marigold & Bell Toranam */}
      <div className="w-full flex justify-center mb-3 sm:mb-4 lg:mb-6 z-20 pointer-events-none px-2 sm:px-6">
        <HangingToran className="w-full max-w-4xl" />
      </div>

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Editorial Content (lg:col-span-5) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start space-y-4"
          >
            {/* Peacock Accent atop */}
            <div className="flex justify-center lg:justify-start w-full">
              <RoyalPeacock className="w-14 h-14 text-gold drop-shadow-sm" />
            </div>

            {/* Sacred Tagline pill */}
            <div className="flex justify-center lg:justify-start w-full">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gold/40 bg-white/70 backdrop-blur-sm text-[#7A6232] text-xs font-serif tracking-widest uppercase shadow-sm">
                <span>॥ ॐ श्री गणेशाय नमः ॥</span>
              </div>
            </div>

            {/* Main Couple Names */}
            <div className="space-y-0.5 pt-1 text-center lg:text-left w-full">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#2D231B] tracking-tight leading-none font-normal">
                {weddingConfig.couple.groom.firstName}
              </h1>
              <div className="font-serif italic font-light text-gold text-3xl sm:text-4xl my-1 text-center lg:text-left lg:pl-1">
                &amp;
              </div>
              <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#2D231B] tracking-tight leading-none font-normal">
                {weddingConfig.couple.bride.firstName}
              </h2>
            </div>

            {/* Auspicious Love Birds */}
            <div className="pt-1 pb-1 flex justify-center lg:justify-start w-full">
              <AuspiciousParrots className="w-24 h-10 text-gold opacity-90" />
            </div>

            {/* Tagline */}
            <p className="font-sans text-xs sm:text-sm text-[#5C4D43] font-light leading-relaxed max-w-sm mx-auto lg:mx-0 text-center lg:text-left">
              {weddingConfig.tagline}
            </p>

            {/* Date & Location */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-cinzel text-[#4A3C32] tracking-wider text-center lg:text-left">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="font-medium">26TH DECEMBER 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="font-medium">PAI RESORTS, BELGAUM, KARNATAKA, INDIA</span>
              </div>
            </div>

            {/* Sumuhurtham Banner Pill */}
            <div className="pt-1 w-full flex justify-center lg:justify-start">
              <div className="w-full max-w-md px-4 py-2.5 rounded-xl bg-[#FAF1E3]/80 border border-gold/30 text-center lg:text-left text-[11px] sm:text-xs font-cinzel tracking-widest text-[#7A5B28] font-semibold shadow-sm">
                SUMUHURTHAM: 11:45 AM (AUSPICIOUS SUMUHURTHAM)
              </div>
            </div>
          </motion.div>

          {/* Right Cinematic Hero Photograph with Flanking Diya Lamps (lg:col-span-7) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="lg:col-span-7 flex justify-center items-center"
          >
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl">
              
              {/* Left Flanking Diya Wall Sconce */}
              <div className="absolute -left-5 sm:-left-6 top-1/2 -translate-y-1/2 z-20">
                <FrameDiya className="w-7 sm:w-8 h-20 text-gold drop-shadow-md" />
              </div>

              {/* Right Flanking Diya Wall Sconce */}
              <div className="absolute -right-5 sm:-right-6 top-1/2 -translate-y-1/2 z-20 scale-x-[-1]">
                <FrameDiya className="w-7 sm:w-8 h-20 text-gold drop-shadow-md" />
              </div>

              {/* Outer Decorative Contour Arch Frame */}
              <div className="absolute -inset-2.5 sm:-inset-3 rounded-[26px] border border-gold/35 pointer-events-none" />

              {/* Main Portrait Masked Container — Sacred Vows Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/30 bg-white/20 aspect-[4/5] sm:aspect-[4/4.8] w-full">
                <img
                  src={weddingConfig.assets.coupleHandsImage}
                  alt="Sai & Shreya Sacred Vows Ceremony"
                  className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700 ease-out"
                  loading="eager"
                />
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
