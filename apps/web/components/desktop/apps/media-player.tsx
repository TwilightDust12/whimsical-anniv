"use client";

import React, { useState, useRef, useEffect } from "react";

export function MediaPlayerApp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.error("Audio playback error:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    audio.addEventListener("timeupdate", updateProgress);
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 text-zinc-800">
      <audio ref={audioRef} src="/assets/music.mp3" loop />
      
      {/* CD Disk Mockup */}
      <div className="relative w-36 h-36 bg-zinc-800 rounded-full flex items-center justify-center border-4 border-zinc-600 shadow-lg overflow-hidden select-none">
        <div
          style={{
            transform: isPlaying ? "rotate(360deg)" : "none",
            transition: isPlaying ? "transform 6s linear infinite" : "none",
            animationName: isPlaying ? "spinCD" : "none",
            animationDuration: "6s",
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#444_20%,_#111_60%)] flex items-center justify-center"
        >
          {/* Hologram CD layer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-pink-500/10 to-yellow-500/10 mix-blend-screen"></div>
          {/* Center hole */}
          <div className="w-8 h-8 bg-[#fafafa] rounded-full border-2 border-zinc-500 z-10 shadow-inner"></div>
        </div>
      </div>

      <style>{`
        @keyframes spinCD {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Controls */}
      <div className="w-full max-w-xs flex flex-col gap-3">
        <h4 className="text-center font-bold text-sky-800 text-sm select-none">💿 Rico Blanco - Balisong (Transformed)</h4>
        {/* Progress Bar */}
        <div className="w-full bg-zinc-200 h-2 rounded-full overflow-hidden border border-zinc-300">
          <div style={{ width: `${progress}%` }} className="bg-sky-500 h-full transition-all duration-300"></div>
        </div>

        <button
          onClick={togglePlay}
          className="w-full py-2 bg-gradient-to-b from-[#e6f5ff] to-[#99ccff] border border-sky-600 hover:brightness-105 rounded font-bold text-[#003366] shadow-sm cursor-pointer select-none"
        >
          {isPlaying ? "⏸ PAUSE" : "▶ PLAY MUSIC"}
        </button>
      </div>
    </div>
  );
}
