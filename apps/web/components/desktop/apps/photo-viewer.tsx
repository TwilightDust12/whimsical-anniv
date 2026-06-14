"use client";

import React, { useState } from "react";

const IMAGES = [
  "20250802_134404.jpg",
  "20250802_134408.jpg",
  "20250913_160108.jpg",
  "20250913_160110.jpg",
  "IMG_0426.jpg",
  "IMG_0431.jpg",
  "IMG_0525.jpg",
  "IMG_0526.jpg",
  "IMG_0527.jpg",
  "IMG_0747.jpg",
  "IMG_0748.jpg",
  "IMG_0749.jpg",
  "IMG_0750.jpg",
  "IMG_1158.jpg",
  "IMG_1159.jpg",
  "IMG_1160.jpg",
  "IMG_1161.jpg",
  "IMG_1162.jpg",
  "IMG_1397.jpg",
  "IMG_1398.jpg",
  "IMG_1612.jpg",
  "IMG_1613.jpg",
  "IMG_1614.jpg",
  "IMG_1615.jpg",
  "IMG_1616.jpg"
];

export function PhotoViewerApp() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const nextPhoto = () => setCurrentIdx((prev) => (prev + 1) % IMAGES.length);
  const prevPhoto = () => setCurrentIdx((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);

  return (
    <div className="flex flex-col h-full bg-[#f0f4f8] relative overflow-hidden -m-4">
      {/* Glossy top gradient */}
      <div className="absolute inset-0 h-16 bg-gradient-to-b from-white/80 to-transparent pointer-events-none z-0"></div>
      
      {/* Main View */}
      <div className="flex-1 p-6 flex items-center justify-center relative z-10">
        <button 
          onClick={prevPhoto} 
          className="absolute left-4 w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-md transition shadow-[0_4px_10px_rgba(0,0,0,0.3)] border border-white/20 z-20 cursor-pointer text-xl"
        >
          ◀
        </button>
        
        <div className="relative max-h-[50vh] flex items-center justify-center bg-white p-2 pb-6 shadow-[0_15px_35px_rgba(0,0,0,0.25)] border border-slate-300 rounded-sm transform transition-transform duration-500 hover:scale-[1.02]">
          <img
            src={`/assets/${IMAGES[currentIdx]}`}
            alt="Gallery"
            className="max-h-[45vh] max-w-full object-contain border border-slate-200"
            draggable={false}
          />
          {/* Subtle reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
        </div>
        
        <button 
          onClick={nextPhoto} 
          className="absolute right-4 w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-md transition shadow-[0_4px_10px_rgba(0,0,0,0.3)] border border-white/20 z-20 cursor-pointer text-xl"
        >
          ▶
        </button>
      </div>
      
      {/* Filmstrip Navbar */}
      <div className="h-24 bg-gradient-to-b from-slate-200 to-slate-300 border-t border-slate-400 flex items-center px-4 gap-3 overflow-x-auto shadow-inner relative z-10">
        {IMAGES.map((img, idx) => (
          <img 
            key={idx} 
            src={`/assets/${img}`} 
            onClick={() => setCurrentIdx(idx)}
            draggable={false}
            className={`h-16 w-16 object-cover cursor-pointer rounded-sm transition-all duration-300 flex-shrink-0 ${currentIdx === idx ? 'border-[3px] border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.9)] scale-110 opacity-100' : 'border border-slate-400 opacity-50 hover:opacity-100 hover:scale-105 hover:border-slate-300'}`} 
          />
        ))}
      </div>
    </div>
  );
}
