'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface MusicContextValue {
  isPlaying: boolean;
  enabled: boolean;
  startMusic: () => void;
  toggleMusic: () => void;
}

const MusicContext = createContext<MusicContextValue>({
  isPlaying: false,
  enabled: true,
  startMusic: () => {},
  toggleMusic: () => {},
});

export function MusicProvider({
  enabled = true,
  children,
}: {
  enabled?: boolean;
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const audio = new Audio('/audio/shehnai-ambient.wav');
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audioRef.current = null;
    };
  }, [enabled]);

  const startMusic = useCallback(() => {
    if (!enabled || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
      });
  }, [enabled]);

  const toggleMusic = useCallback(() => {
    if (!enabled || !audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [enabled]);

  return (
    <MusicContext.Provider value={{ isPlaying, enabled, startMusic, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useWeddingMusic() {
  return useContext(MusicContext);
}
