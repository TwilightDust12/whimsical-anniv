"use client";

import React from "react";

export function DesktopWidgets() {
  return (
    <div className="flex flex-col gap-4 w-48 shrink-0 select-none">
      {/* Calendar Widget */}
      <div className="aero-glass p-3 rounded-lg flex flex-col items-center text-white text-center">
        <span className="text-xs uppercase tracking-wider font-semibold opacity-80">June</span>
        <span className="text-5xl font-bold font-sans tracking-tighter my-1">15</span>
        <span className="text-xs font-semibold px-2 py-0.5 bg-white/20 rounded-full">Anniversary</span>
      </div>

      {/* Sticky Note Widget */}
      <div className="bg-gradient-to-b from-[#fef08a] to-[#fde047] border border-yellow-400 p-4 rounded shadow-md rotate-[-1deg] text-[#713f12] text-xs font-sans font-medium flex flex-col gap-1 leading-snug">
        <div className="font-bold text-center border-b border-yellow-400/50 pb-1 mb-1">📌 Happy Anniversary!</div>
        <p>Double-click the icons on the desktop to explore folders, check photos, and play some music!</p>
      </div>
    </div>
  );
}
