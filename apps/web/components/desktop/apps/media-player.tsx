"use client";

import React, { useState, useRef, useEffect } from "react";

export function MediaPlayerApp() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
        console.warn("Autoplay blocked:", err);
        setIsPlaying(false);
      });
    }
  }, []);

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
    <div className="flex flex-col h-full bg-gradient-to-b from-slate-800 via-slate-900 to-black relative overflow-hidden -m-4">
      {/* Glossy top highlight */}
      <div className="absolute inset-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-0"></div>
      
      <audio ref={audioRef} src="/assets/music.mp3" loop />
      
      <div className="flex flex-1 p-6 gap-6 relative z-10 items-center">
        {/* CD Disk Mockup */}
        <div className="relative w-28 h-28 bg-zinc-900 rounded-full flex items-center justify-center border-[3px] border-slate-500 shadow-[0_10px_20px_rgba(0,0,0,0.6)] overflow-hidden shrink-0">
          <div
            style={{
              transform: isPlaying ? "rotate(360deg)" : "none",
              transition: isPlaying ? "transform 6s linear infinite" : "none",
              animationName: isPlaying ? "spinCD" : "none",
              animationDuration: "6s",
              animationIterationCount: "infinite",
              animationTimingFunction: "linear",
            }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#333_20%,_#050505_60%)] flex items-center justify-center"
          >
            {/* Hologram CD layer */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 via-pink-500/20 to-yellow-400/20 mix-blend-screen"></div>
            {/* Center hole */}
            <div className="w-6 h-6 bg-slate-900 rounded-full border border-slate-600 z-10 shadow-inner"></div>
          </div>
        </div>

        <style>{`
          @keyframes spinCD {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes eqBounce {
            0%, 100% { height: 4px; }
            50% { height: 24px; }
          }
          .eq-bar { animation: eqBounce 1s infinite ease-in-out; }
        `}</style>

        {/* Track Info */}
        <div className="flex-1 flex flex-col justify-center">
          <h4 className="font-bold text-white text-xl drop-shadow-md tracking-wide">Balisong</h4>
          <p className="text-sky-400 text-sm font-medium mt-1">Rico Blanco (Transformed)</p>
          
          {/* Equalizer Visualizer */}
          <div className="flex items-end gap-1 h-8 mt-3 opacity-80">
            {[1.2, 0.8, 1.5, 0.5, 1.1, 0.9, 1.3, 0.6].map((delay, i) => (
              <div 
                key={i} 
                className="w-1.5 bg-gradient-to-t from-sky-600 to-cyan-300 rounded-t-sm shadow-[0_0_5px_rgba(56,189,248,0.5)]"
                style={{
                  height: isPlaying ? '20px' : '4px',
                  animation: isPlaying ? `eqBounce ${delay}s infinite ease-in-out` : 'none',
                  transition: 'height 0.3s ease'
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls bar */}
      <div className="bg-gradient-to-t from-black to-slate-800 border-t border-slate-600 p-4 flex flex-col gap-3 relative z-10 shadow-[0_-5px_15px_rgba(0,0,0,0.5)]">
        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-black shadow-inner">
          <div style={{ width: `${progress}%` }} className="bg-gradient-to-r from-sky-600 to-cyan-400 h-full shadow-[0_0_10px_#22d3ee] transition-all duration-300 relative">
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/50 blur-[2px]"></div>
          </div>
        </div>

        {/* Play Button */}
        <div className="flex justify-center items-center gap-6 mt-1">
          <button className="text-slate-400 hover:text-white transition">⏮</button>
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-gradient-to-b from-slate-600 to-slate-900 border border-slate-400 shadow-[0_0_15px_rgba(56,189,248,0.2),_inset_0_2px_4px_rgba(255,255,255,0.3)] flex items-center justify-center hover:scale-105 transition hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] cursor-pointer group"
          >
            {isPlaying ? (
              <div className="flex gap-1">
                <div className="w-1.5 h-4 bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)] group-hover:bg-cyan-100"></div>
                <div className="w-1.5 h-4 bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)] group-hover:bg-cyan-100"></div>
              </div>
            ) : (
              <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[11px] border-l-white border-b-[7px] border-b-transparent ml-1 shadow-[0_0_5px_rgba(255,255,255,0.8)] group-hover:border-l-cyan-100"></div>
            )}
          </button>
          <button className="text-slate-400 hover:text-white transition">⏭</button>
        </div>
      </div>
    </div>
  );
}
