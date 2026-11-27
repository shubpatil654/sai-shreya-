import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export const AudioPlayer = ({ shouldPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  // Smooth cinematic volume ramp
  const fadeInAudio = useCallback((audio, targetVolume = 0.85, durationMs = 1200) => {
    if (!audio) return;
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    audio.volume = 0.05;
    const stepTime = 50;
    const steps = durationMs / stepTime;
    const volumeStep = (targetVolume - 0.05) / steps;

    fadeIntervalRef.current = setInterval(() => {
      if (!audio) {
        clearInterval(fadeIntervalRef.current);
        return;
      }
      if (audio.volume + volumeStep < targetVolume) {
        audio.volume += volumeStep;
      } else {
        audio.volume = targetVolume;
        clearInterval(fadeIntervalRef.current);
      }
    }, stepTime);
  }, []);

  // Play function that safely handles browser autoplay policies
  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
          fadeInAudio(audio, 0.85, 1200);
        })
        .catch((err) => {
          // Browser prevented autoplay pending a user click/tap
          console.warn('Autoplay waiting for user gesture:', err.name);
          setIsPlaying(false);
        });
    }
  }, [fadeInAudio]);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
          fadeInAudio(audio, 0.85, 800);
        })
        .catch((err) => {
          console.warn('Playback error:', err);
        });
    }
  }, [isPlaying, fadeInAudio]);

  // Start audio as soon as the hero section appears after the splash screen
  useEffect(() => {
    if (!shouldPlay) return;

    // 1. Immediately trigger playback when the hero section appears
    startAudio();

    // 2. Attach fallback listeners in case browser policy required a direct tap
    const handleGesture = () => {
      startAudio();
    };

    const gestureEvents = ['click', 'pointerdown', 'touchstart', 'keydown'];
    gestureEvents.forEach((evt) => {
      window.addEventListener(evt, handleGesture, { once: true, passive: true });
    });

    const handleCustomTrigger = () => {
      startAudio();
    };
    window.addEventListener('play-wedding-audio', handleCustomTrigger);

    return () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, handleGesture);
      });
      window.removeEventListener('play-wedding-audio', handleCustomTrigger);
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
  }, [shouldPlay, startAudio]);

  return (
    <>
      {/* High Quality Jahaan MP3 Track (Preloaded in background so it starts instantly) */}
      <audio
        ref={audioRef}
        src={weddingConfig.assets.audioTrack}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Audio Control Indicator (Revealed once Hero section appears) */}
      {shouldPlay && (
        <div className="fixed bottom-6 right-6 z-40 select-none transition-opacity duration-700">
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
      )}
    </>
  );
};
