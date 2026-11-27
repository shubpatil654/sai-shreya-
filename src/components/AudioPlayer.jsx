import React, { useRef, useEffect } from 'react';
import { weddingConfig } from '../data/weddingConfig';

export const AudioPlayer = () => {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.8;

    // Attempt playback immediately
    const startPlay = () => {
      if (!audio) return;
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            removeInteractionListeners();
          })
          .catch(() => {
            // Autoplay restricted until first user interaction; listeners will catch it
          });
      }
    };

    const handleInteraction = () => {
      startPlay();
    };

    const interactionEvents = ['click', 'pointerdown', 'touchstart', 'scroll', 'wheel', 'keydown'];

    const addInteractionListeners = () => {
      interactionEvents.forEach((evt) => {
        window.addEventListener(evt, handleInteraction, { passive: true, once: true });
      });
    };

    const removeInteractionListeners = () => {
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, handleInteraction);
      });
    };

    // Try playing immediately on mount
    startPlay();

    // Listen for the first touch, scroll, swipe, or keydown on the page
    addInteractionListeners();

    return () => {
      removeInteractionListeners();
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={weddingConfig.assets.audioTrack}
      loop
      autoPlay
      preload="auto"
      className="hidden"
      aria-hidden="true"
    />
  );
};
