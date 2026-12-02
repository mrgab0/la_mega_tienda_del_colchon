"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Radio, Play, Pause, Volume2, VolumeX, ExternalLink, Sparkles, ChevronDown, ChevronUp, Music } from "lucide-react";

interface RadioColchonPlayerProps {
  streamUrl?: string;
  title?: string;
  description?: string;
}

export function RadioColchonPlayer({
  streamUrl = "https://radiocolchon.com",
  title = "Radio Colchón",
  description = "Frecuencias y Música para Dormir",
}: RadioColchonPlayerProps) {
  const pathname = usePathname();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const directAudioSource = "https://stream.zeno.fm/f3wvbbqmdg8uv";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setAudioError(false);
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn("Audio play blocked or stream error:", err);
          window.open(streamUrl, "_blank");
        });
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <aside aria-label="Reproductor Radio Colchón" className="fixed bottom-6 left-6 z-40 max-w-sm transition-all duration-300">
      <audio
        ref={audioRef}
        src={directAudioSource}
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => setAudioError(true)}
      />

      <div className="relative group">
        {/* Glow effect morado Editorial Violet */}
        <div className="absolute -inset-1 bg-gradient-to-r from-dark-primary via-dark-secondary to-dark-tertiary rounded-sm blur-sm opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse"></div>

        <div className="relative bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface rounded-sm shadow-2xl p-gutter-md sm:p-gutter-lg w-[310px] sm:w-[340px] backdrop-blur-md">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant pb-gutter-sm mb-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-sm bg-dark-primary text-dark-on-primary border border-dark-outline-variant">
                <Radio className={`w-4 h-4 ${isPlaying ? "animate-pulse text-white" : "text-dark-on-surface-variant"}`} />
                {isPlaying && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-success rounded-full animate-ping"></span>
                )}
              </div>
              <div>
                <div className="flex items-center gap-gutter-xs">
                  <span className="font-price text-label-sm text-dark-on-surface uppercase tracking-wider">
                    {title}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-success/20 text-success border border-success/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse mr-1"></span> EN VIVO
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-gutter-xs">
              <a
                href={streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir Radio Colchón en nueva pestaña"
                className="text-dark-on-surface-variant hover:text-dark-primary p-1 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? "Expandir reproductor de radio" : "Minimizar reproductor de radio"}
                className="text-dark-on-surface-variant hover:text-dark-primary p-1 transition-colors"
              >
                {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {!isMinimized && (
            <div className="space-y-gutter-md">
              {/* Description / Binaural indicator */}
              <p className="font-price text-label-sm text-dark-on-surface-variant flex items-center gap-gutter-xs leading-snug">
                <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">sparkles</span>
                <span>{description}</span>
              </p>

              {/* Player Controls */}
              <div className="flex items-center justify-between gap-gutter-sm bg-dark-surface-container-lowest rounded-sm p-gutter-sm px-gutter-md border border-dark-outline-variant">
                <button
                  type="button"
                  onClick={togglePlay}
                  className={`flex items-center justify-center w-10 h-10 rounded-sm font-bold transition-transform active:scale-95 shadow-md ${
                    isPlaying
                      ? "bg-dark-primary text-dark-on-primary hover:bg-dark-on-primary-container"
                      : "bg-dark-primary text-dark-on-primary hover:bg-dark-on-primary-container"
                  }`}
                  aria-label={isPlaying ? "Pausar Radio Colchón" : "Reproducir Radio Colchón"}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>

                {/* Animated Equalizer Wave */}
                <div className="flex-1 flex items-center justify-center gap-gutter-xs h-6 px-gutter-sm">
                  {[40, 75, 100, 60, 90, 45, 80, 50, 70, 30].map((height, i) => (
                    <span
                      key={i}
                      className={`w-1 bg-gradient-to-t from-dark-primary to-dark-secondary rounded-full transition-all duration-300 ${
                        isPlaying ? "animate-pulse" : "opacity-30"
                      }`}
                      style={{
                        height: isPlaying ? `${Math.max(15, (height * (i % 2 === 0 ? 1 : 0.7)))}%` : "20%",
                        animationDelay: `${i * 100}ms`,
                      }}
                    ></span>
                  ))}
                </div>

                {/* Volume Slider & Mute */}
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                    className="text-dark-on-surface-variant hover:text-dark-primary transition-colors"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    aria-label="Control de volumen de Radio Colchón"
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      if (isMuted) setIsMuted(false);
                    }}
                    className="w-14 h-1 bg-dark-surface-container-lowest rounded-lg appearance-none cursor-pointer accent-dark-primary"
                  />
                </div>
              </div>

              {/* Station footer link */}
              <div className="flex items-center justify-between text-[10px] text-dark-on-surface-variant pt-gutter-xs">
                <span className="flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">music_note</span>
                  <span>Streaming Psychoacoustic</span>
                </span>
                <a
                  href="https://radiocolchon.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-primary hover:text-dark-secondary hover:underline font-bold"
                >
                  radiocolchon.com ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
