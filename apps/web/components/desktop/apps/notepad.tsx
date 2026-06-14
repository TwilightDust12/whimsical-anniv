"use client";

import React, { useState } from "react";

const LETTER_TEXT = `Dear Cam,

Happy Anniversary! ❤️

I wanted to make something unique to celebrate us and how much you mean to me.
Looking back at the past year, every single memory we've shared makes me smile.
I hope you love this little trip down memory lane! You will always be special to me, 
and I can't wait to make more memories together.

Forever yours,
Jy <3`;

export function NotepadApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-gradient-to-br from-pink-50 to-sky-50 min-h-[400px] overflow-hidden relative">
      
      {/* Falling Hearts Background (Only when open) */}
      {isOpen && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i} 
              className="absolute text-pink-300 opacity-60 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animation: `fall ${5 + Math.random() * 5}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
                fontSize: `${10 + Math.random() * 20}px`
              }}
            >
              ❤️
            </div>
          ))}
          <style>{`
            @keyframes fall {
              0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
              10% { opacity: 0.6; }
              90% { opacity: 0.6; }
              100% { transform: translateY(500px) rotate(360deg); opacity: 0; }
            }
          `}</style>
        </div>
      )}

      {/* The Envelope */}
      <div 
        className={`relative transition-all duration-1000 ease-in-out cursor-pointer group ${isOpen ? 'translate-y-[200px]' : 'hover:-translate-y-2'}`}
        onClick={() => setIsOpen(true)}
      >
        {/* Envelope Back */}
        <div className="w-80 h-52 bg-gradient-to-br from-pink-200 to-pink-300 rounded-xl shadow-xl border border-pink-100 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
        </div>

        {/* The Letter inside */}
        <div className={`absolute top-2 left-2 right-2 bg-white rounded-lg shadow-lg border border-pink-100 transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-10 ${isOpen ? '-translate-y-[340px] h-[360px] p-6' : 'translate-y-0 h-48 p-4'}`}>
          <div className={`w-full h-full flex flex-col font-serif transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {LETTER_TEXT.split('\n').map((line, i) => (
                <p key={i} className={`text-slate-700 leading-relaxed ${line === '' ? 'h-4' : ''} ${i === 0 || i >= 9 ? 'font-bold text-pink-600' : ''}`}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Envelope Front Flaps */}
        <div className="absolute inset-0 pointer-events-none z-20">
           {/* Left flap */}
           <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-br from-pink-300/80 to-pink-400/80 backdrop-blur-md" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
           {/* Right flap */}
           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-bl from-pink-300/80 to-pink-400/80 backdrop-blur-md" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}></div>
           {/* Bottom flap */}
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-pink-400/90 to-pink-300/90 backdrop-blur-md shadow-[0_-5px_15px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}></div>
        </div>

        {/* Envelope Top Flap (Animated opening) */}
        <div 
          className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-pink-200/90 to-pink-300/90 backdrop-blur-md transition-transform duration-1000 ease-in-out z-30 shadow-[0_5px_15px_rgba(0,0,0,0.1)] origin-top ${isOpen ? 'rotate-x-[180deg] opacity-0' : 'rotate-x-0 opacity-100'}`} 
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
        ></div>

        {/* Glossy Seal */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-lg border-2 border-red-300 z-40 transition-all duration-700 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]'}`}>
          <span className="text-white drop-shadow-md text-sm font-bold tracking-tighter">JY</span>
          <div className="absolute top-1 left-2 w-4 h-2 bg-white/40 rounded-full blur-[1px]"></div>
        </div>
      </div>

      {!isOpen && (
        <div className="absolute bottom-10 text-pink-400 font-bold tracking-widest text-sm uppercase animate-pulse drop-shadow-sm pointer-events-none">
          Click to open
        </div>
      )}
    </div>
  );
}
