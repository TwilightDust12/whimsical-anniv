"use client";

import React, { useState } from "react";

import { NaveenFlower } from "./naveen-flower";

export function DesktopWidgets() {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <div className="flex flex-col gap-4 w-48 shrink-0 select-none">
      {/* Glass Analog Clock Widget */}
      <AnalogClock />

      {/* Calendar Widget */}
      <div className="aero-glass p-4 rounded-2xl flex flex-col items-center text-white text-center shadow-xl border border-white/60">
        <span className="text-[11px] uppercase tracking-widest font-bold aero-text-shadow">June</span>
        <span className="text-6xl font-bold font-sans tracking-tighter my-2 aero-text-shadow">15</span>
        <span className="text-[10px] font-bold px-3 py-1 bg-gradient-to-b from-sky-400 to-sky-600 rounded-full border border-white/50 text-white shadow-inner">ANNIVERSARY</span>
      </div>

      {/* Sticky Note Widget */}
      <div className="bg-gradient-to-br from-[#ffffcc] to-[#ffeba1] border border-white/80 p-5 rounded-lg shadow-xl text-[#8b5a2b] text-xs font-sans font-medium flex flex-col gap-2 leading-relaxed rotate-1">
        <div className="font-bold text-center pb-2 mb-1 flex items-center justify-center gap-2 border-b border-[#d1a657]/40">
          <span className="text-[#d1a657]">📌</span> Happy Anniversary!
        </div>
        <p className="text-[#5e3a10] font-medium text-center">Click the icons on the desktop to explore folders, check photos, and play some music.</p>
      </div>

      {/* Surprise Button Widget */}
      <button 
        onClick={() => setShowSurprise(true)}
        className="aero-glass p-3 rounded-xl flex items-center justify-center text-white font-bold shadow-[0_8px_20px_rgba(0,0,0,0.2)] border border-white/60 hover:scale-[1.03] transition-all active:scale-95 cursor-pointer aero-text-shadow overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400/40 via-purple-400/40 to-sky-400/40 group-hover:opacity-100 opacity-60 transition-opacity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>
        <span className="relative z-10 flex items-center gap-2">🎁 Click for a surprise!</span>
      </button>

      {/* The Surprise Modal */}
      {showSurprise && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-[100]" onClick={() => setShowSurprise(false)}>
          <link rel="stylesheet" href="/flower.css?v=5" />
          <div className="bg-white/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-[600px] w-full flex flex-col items-center gap-4 relative border border-white/50 animate-aero-pop backdrop-blur-xl" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-5 text-xl font-bold text-slate-400 hover:text-slate-700 cursor-pointer transition z-[200]" onClick={() => setShowSurprise(false)}>✕</button>
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-sky-500 to-pink-500 text-transparent bg-clip-text text-center tracking-tight drop-shadow-sm mt-2">For You 🤍</h2>
            <p className="text-slate-600 text-center font-medium text-sm px-4">Watch your gardenias bloom...</p>
            
            <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)] border-[4px] border-white relative mt-2 bg-gradient-to-b from-[#e0f7fa] to-[#e8f5e9]">
               <NaveenFlower />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AnalogClock() {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const secondsDegrees = time.getSeconds() * 6;
  const minsDegrees = time.getMinutes() * 6 + time.getSeconds() * 0.1;
  const hoursDegrees = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  return (
    <div className="w-48 h-48 rounded-full aero-glass border-[4px] border-white/60 shadow-[0_15px_35px_rgba(0,0,0,0.3),inset_0_10px_20px_rgba(255,255,255,0.8)] relative flex items-center justify-center p-2 mb-2 group transition-transform duration-300 hover:scale-105">
      {/* Clock Face Inner Gloss */}
      <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/40 to-transparent shadow-[inset_0_-10px_20px_rgba(0,0,0,0.1)] pointer-events-none"></div>
      
      {/* Clock Ticks */}
      {[...Array(12)].map((_, i) => (
        <div 
          key={i} 
          className="absolute w-full h-full flex justify-center"
          style={{ transform: `rotate(${i * 30}deg)` }}
        >
          <div className={`w-1.5 rounded-full bg-white/80 shadow-sm mt-2 ${i % 3 === 0 ? 'h-4' : 'h-2'}`}></div>
        </div>
      ))}

      {mounted && (
        <>
          {/* Hour Hand */}
          <div 
            className="absolute w-2.5 h-12 bg-gradient-to-b from-slate-700 to-slate-900 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
            style={{ left: '50%', bottom: '50%', transformOrigin: 'bottom center', transform: `translateX(-50%) rotate(${hoursDegrees}deg)` }}
          />
          
          {/* Minute Hand */}
          <div 
            className="absolute w-1.5 h-16 bg-gradient-to-b from-sky-600 to-sky-900 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
            style={{ left: '50%', bottom: '50%', transformOrigin: 'bottom center', transform: `translateX(-50%) rotate(${minsDegrees}deg)` }}
          />
          
          {/* Second Hand */}
          <div 
            className="absolute w-0.5 h-20 bg-pink-500 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
            style={{ left: '50%', bottom: '50%', transformOrigin: 'bottom center', transform: `translateX(-50%) rotate(${secondsDegrees}deg)` }}
          />
        </>
      )}
      
      {/* Center Pin */}
      <div className="absolute w-4 h-4 bg-gradient-to-br from-white to-slate-300 rounded-full shadow-md border border-slate-400 z-10 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
      </div>

      {/* Top Glass Glare Overlay */}
      <div className="absolute top-1 left-2 w-40 h-20 bg-gradient-to-b from-white/60 to-transparent rounded-t-full pointer-events-none"></div>
    </div>
  );
}
