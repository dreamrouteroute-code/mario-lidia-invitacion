import React, { useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingData } from '../data/weddingData';

// Singleton instance to guarantee exactly one persistent audio context across renders
let globalAudio: HTMLAudioElement | null = null;

export function getAudioInstance(): HTMLAudioElement {
  if (!globalAudio) {
    globalAudio = new Audio(weddingData.music.src);
    globalAudio.loop = true;
    globalAudio.volume = 0.45;
    
    console.log("Ruta de audio:", weddingData.music.src);
    
    globalAudio.addEventListener('error', (e) => {
      console.warn("El archivo de música local no se encuentra o no se puede cargar todavía:", e);
    });
  }
  return globalAudio;
}

interface AudioPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function AudioPlayer({
  isPlaying,
  setIsPlaying,
}: AudioPlayerProps) {
  
  useEffect(() => {
    const audio = getAudioInstance();
    
    if (isPlaying) {
      audio.play()
        .then(() => {
          // Quietly log to console as requested
          console.log("Audio iniciado correctamente");
        })
        .catch((err) => {
          console.error("Error al reproducir audio:", err);
          setIsPlaying(false);
        });
    } else {
      audio.pause();
      console.log("Audio pausado");
    }
  }, [isPlaying, setIsPlaying]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = getAudioInstance();
    if (isPlaying) {
      audio.pause();
      console.log("Audio pausado");
      setIsPlaying(false);
    } else {
      console.log("Intentando reproducir audio");
      audio.play()
        .then(() => {
          console.log("Audio reanudado");
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Error al reproducir audio:", err);
          setIsPlaying(false);
        });
    }
  };

  return (
    <button
      id="audio-control-button"
      onClick={togglePlay}
      className="fixed bottom-5 right-5 z-50 p-2.5 rounded-full bg-brand-forest/95 text-brand-warm-white shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-brand-gold/30 cursor-pointer backdrop-blur-sm animate-fade-in"
      title={isPlaying ? "🔊 Música activa - Presiona para pausar" : "🔇 Música pausada - Presiona para reproducir"}
    >
      {isPlaying ? (
        <Volume2 className="w-4 h-4 animate-pulse text-brand-warm-white" />
      ) : (
        <VolumeX className="w-4 h-4 text-brand-warm-white/70" />
      )}
    </button>
  );
}
