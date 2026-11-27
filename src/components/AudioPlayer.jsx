import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);

  // Play function that safely catches browser autoplay restrictions
  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.85;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((err) => {
          // Browser prevented autoplay pending user click/tap
          console.warn('Autoplay waiting for user gesture:', err.name);
          setIsPlaying(false);
        });
    }
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.85;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((err) => {
          console.warn('Playback error:', err);
        });
    }
  }, [isPlaying]);

  useEffect(() => {
    const handleGesture = () => {
      startAudio();
    };

    // 1. Try to autoplay right away on load
    startAudio();

    // 2. Also listen for any genuine user activation gestures on the page
    const gestureEvents = ['click', 'pointerdown', 'touchstart', 'touchend', 'keydown'];
    gestureEvents.forEach((evt) => {
      window.addEventListener(evt, handleGesture, { passive: true });
    });

    // Custom event dispatched when doors open
    window.addEventListener('play-wedding-audio', handleGesture);

    return () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, handleGesture);
      });
      window.removeEventListener('play-wedding-audio', handleGesture);
    };
  }, [startAudio]);

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* High Quality Jahaan MP3 Track */}
      <audio
        ref={audioRef}
        src={weddingConfig.assets.audioTrack}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Audio Control Indicator */}
      {isPlaying ? (
        // When Playing: Minimal luxury floating audio badge
        <button
          onClick={toggleAudio}
          aria-label="Mute background music"
          title="Mute Music"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/40 bg-[#FAF7F0]/90 backdrop-blur-md text-[#5C4D43] text-xs font-serif shadow-md hover:border-gold hover:text-espresso transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-center gap-[2px] pr-1">
            <span className="h-2.5 w-[2px] bg-gold rounded-full animate-[pulse_0.9s_ease-in-out_infinite]" />
            <span className="h-4 w-[2px] bg-gold rounded-full animate-[pulse_1.2s_ease-in-out_infinite_0.2s]" />
            <span className="h-2 w-[2px] bg-gold rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.4s]" />
          </div>
          <span className="text-[11px] font-cinzel tracking-wider text-gold-deep hidden sm:inline">
            Jahaan
          </span>
          <Volume2 className="w-3.5 h-3.5 text-gold shrink-0" />
        </button>
      ) : (
        // When Blocked by Browser or Paused: Clear, inviting pill to start music
        <button
          onClick={toggleAudio}
          aria-label="Play wedding song Jahaan"
          title="Play Song: Jahaan"
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-gold/60 bg-[#FAF7F0] text-[#5C4D43] text-xs font-serif shadow-luxury hover:border-gold hover:scale-105 transition-all duration-300 animate-bounce"
        >
          <Music className="w-4 h-4 text-gold shrink-0 animate-spin" style={{ animationDuration: '3s' }} />
          <span className="font-medium text-espresso tracking-wide text-xs">
            Tap to Play Music
          </span>
          <VolumeX className="w-3.5 h-3.5 text-gold/80 shrink-0" />
        </button>
      )}
    </div>
  );
};
