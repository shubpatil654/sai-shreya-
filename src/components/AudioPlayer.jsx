import React, { useState, useRef, useEffect, useCallback } from 'react';
import { VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Set ambient volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.8;
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Audio playback could not start:', err);
          setIsPlaying(false);
        });
    }
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 select-none">
      {/* High Quality Local MP3 Track */}
      <audio
        ref={audioRef}
        src={weddingConfig.assets.audioTrack}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Music Status Pill */}
      <div 
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && togglePlay()}
        className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 bg-[#FAF7F0]/95 backdrop-blur-md text-[#5C4D43] text-xs font-serif tracking-wider shadow-md cursor-pointer hover:border-gold hover:text-espresso transition-all duration-300"
      >
        <Music className={`w-3.5 h-3.5 text-gold shrink-0 ${isPlaying ? 'animate-bounce' : 'opacity-70'}`} />
        <span className="max-w-[240px] truncate">
          {isPlaying ? (
            <span>Playing: <strong className="font-semibold text-espresso">{weddingConfig.assets.audioTitle}</strong></span>
          ) : (
            <span>Play Song: <strong className="font-semibold text-espresso">Jahaan</strong></span>
          )}
        </span>
      </div>

      {/* Round Luxury Equalizer Button */}
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play Jahaan by Lost Stories & Jai Dhir"}
        className={`relative flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-[#FAF7F0]/95 text-[#5C4D43] shadow-md backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:text-espresso ${
          isPlaying ? "ring-2 ring-gold/40 ring-offset-2 ring-offset-[#FAF7F0]" : ""
        }`}
      >
        {isPlaying ? (
          <div className="flex items-center gap-[2.5px] px-1">
            <span className="h-3 w-[2.5px] bg-gold rounded-full animate-[pulse_0.9s_ease-in-out_infinite]" />
            <span className="h-5 w-[2.5px] bg-gold rounded-full animate-[pulse_1.2s_ease-in-out_infinite_0.2s]" />
            <span className="h-2 w-[2.5px] bg-gold rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.4s]" />
            <span className="h-4.5 w-[2.5px] bg-gold rounded-full animate-[pulse_1.1s_ease-in-out_infinite_0.1s]" />
          </div>
        ) : (
          <VolumeX className="h-4 w-4 opacity-75 transition-opacity hover:opacity-100" />
        )}
      </button>
    </div>
  );
};
