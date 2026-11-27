import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { SectionDivider, SouthIndianToran } from '../components/Ornaments';
import { MapPin, Navigation, Plane, Train, ExternalLink, Sparkles } from 'lucide-react';

export const Venue = () => {
  const venues = weddingConfig.venues || [
    {
      id: "pai-resorts",
      tag: "Sangeet & Sacred Ceremony",
      name: weddingConfig.venue.name,
      city: weddingConfig.venue.city,
      address: weddingConfig.venue.address,
      googleMapsUrl: weddingConfig.venue.googleMapsUrl,
      image: weddingConfig.assets.venueImage,
      airportDistance: weddingConfig.venue.airportDistance,
      railwayDistance: weddingConfig.venue.railwayDistance,
      eventsCovered: "Shreemant Poojan, Sangeet Night & The Wedding Ceremony",
      description: "A serene resort retreat nestled amidst tranquil greens, hosting the holy wedding rituals and musical celebrations with grand South Indian royal hospitality.",
    },
    {
      id: "shagun-gardens",
      tag: "Grand Reception Gala",
      name: "SHAGUN GARDENS",
      city: "Belgaum, Karnataka, India",
      address: "Khanapur Road, Udyambag, Belagavi (Belgaum), Karnataka 590008",
      googleMapsUrl: "https://maps.app.goo.gl/6SMhdvPFghzLSCCq6",
      image: "/images/venue-shagun.jpg",
      airportDistance: "Belagavi Airport (IXG) — 16 km (approx. 25 mins)",
      railwayDistance: "Belagavi Railway Station — 6 km (approx. 15 mins)",
      eventsCovered: "The Grand Wedding Reception Celebration (Monday, 28th Dec)",
      description: "A magnificent celebratory venue adorned with glowing chandeliers, luminous arches, and lush open lawns for an unforgettable evening of dinner, music, and joy.",
    },
  ];

  return (
    <section id="venue" className="py-24 sm:py-32 px-6 bg-[#F5EFE6] relative overflow-hidden">
      
      {/* South Indian Toranam on top */}
      <SouthIndianToran className="mb-6" />

      {/* Decorative blurred accents */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-champagne/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinzel text-xs sm:text-sm tracking-widest-luxury uppercase text-gold-deep mb-2"
          >
            Auspicious Destinations &bull; Belgaum, Karnataka
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif italic text-4xl sm:text-6xl text-espresso mb-4"
          >
            The Destinations
          </motion.h2>
          <SectionDivider />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-espresso/70 tracking-wider uppercase"
          >
            Two grand celebration venues welcoming our cherished family &amp; friends
          </motion.p>
        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {venues.map((v, index) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="rounded-3xl overflow-hidden border border-gold/30 bg-white/90 shadow-luxury hover:border-gold/60 transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                {/* Panoramic Venue Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-champagne-light">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/35 to-transparent pointer-events-none" />
                  
                  {/* Tag Pill */}
                  <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-espresso/80 backdrop-blur-md text-ivory-100 font-cinzel text-[11px] tracking-widest uppercase border border-gold/40">
                    {v.tag}
                  </div>

                  {/* Header in image */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="font-serif italic text-2xl sm:text-3xl text-white mb-1">
                      {v.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-ivory-200/90 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{v.city}</span>
                    </p>
                  </div>
                </div>

                {/* Venue Details */}
                <div className="p-6 sm:p-8 space-y-5">
                  {/* Events Covered Chip */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-champagne/30 border border-gold/30 text-espresso text-xs font-cinzel tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{v.eventsCovered}</span>
                  </div>

                  {/* Address */}
                  <div className="space-y-1.5">
                    <h4 className="font-cinzel text-xs tracking-widest uppercase text-gold-deep font-semibold">
                      Address &amp; Location
                    </h4>
                    <p className="font-sans text-sm text-espresso/85 leading-relaxed font-light">
                      {v.address}
                    </p>
                  </div>

                  {/* Transit Information */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-champagne-light/50 border border-gold/15 text-xs font-sans text-espresso/80">
                      <Plane className="w-4 h-4 text-gold shrink-0" />
                      <span className="truncate">{v.airportDistance}</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-champagne-light/50 border border-gold/15 text-xs font-sans text-espresso/80">
                      <Train className="w-4 h-4 text-gold shrink-0" />
                      <span className="truncate">{v.railwayDistance}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-8 pt-0">
                <a
                  href={v.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-espresso text-ivory-100 font-sans text-xs tracking-widest uppercase hover:bg-gold hover:text-white transition-colors duration-300 shadow-md group/btn"
                >
                  <Navigation className="w-3.5 h-3.5 text-gold group-hover/btn:text-white transition-colors" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
