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
    <div className="flex flex-col items-center gap-4 text-zinc-800">
      <div className="relative w-full max-w-sm aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-zinc-300 shadow-md flex items-center justify-center">
        <img
          src={`/assets/${IMAGES[currentIdx]}`}
          alt="Cam gallery"
          className="max-w-full max-h-full object-contain"
        />
      </div>
      
      {/* Photo Info and Navigation controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={prevPhoto}
          className="px-3 py-1 bg-zinc-200 border border-zinc-300 hover:bg-zinc-300 rounded font-semibold text-sm cursor-pointer select-none"
        >
          ◀ Prev
        </button>
        <span className="text-xs text-zinc-500 font-mono select-none">{currentIdx + 1} / {IMAGES.length}</span>
        <button
          onClick={nextPhoto}
          className="px-3 py-1 bg-zinc-200 border border-zinc-300 hover:bg-zinc-300 rounded font-semibold text-sm cursor-pointer select-none"
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}
