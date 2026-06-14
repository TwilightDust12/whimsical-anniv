"use client";

import React, { useState } from "react";

const MILESTONES = [
  { date: "June 15, 2024", title: "First Meeting", desc: "Where the adventure started. Sparks flew!", icon: "✨" },
  { date: "August 2024", title: "First Date", desc: "Walking under the stars and endless talks.", icon: "☕" },
  { date: "December 2024", title: "Holiday Trip", desc: "A cozy winter together full of laughter.", icon: "❄️" },
  { date: "June 15, 2026", title: "Two Year Anniversary", desc: "Celebrating our bond and the beautiful moments ahead.", icon: "❤️" }
];

export function ExplorerApp() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className="flex gap-4 h-full text-zinc-800 font-sans min-h-[250px]">
      <div className="w-1/3 border-r border-zinc-200 pr-2 flex flex-col gap-1">
        <h4 className="font-semibold text-xs text-zinc-400 uppercase tracking-wider mb-2">Milestones</h4>
        <div className="flex flex-col gap-1">
          {MILESTONES.map((m, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`text-left text-sm p-2 rounded hover:bg-sky-100 flex items-center gap-2 transition cursor-pointer ${selected === idx ? "bg-sky-200 font-medium" : ""}`}
            >
              <span>📂</span>
              <span>{m.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 pl-2">
        {selected !== null && MILESTONES[selected] ? (
          <div className="flex flex-col gap-2">
            <span className="text-3xl">{MILESTONES[selected].icon}</span>
            <h3 className="font-bold text-lg text-sky-800">{MILESTONES[selected].title}</h3>
            <span className="text-xs text-zinc-500 font-semibold">{MILESTONES[selected].date}</span>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{MILESTONES[selected].desc}</p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-400 text-sm">
            Select a milestone folder to explore our memories
          </div>
        )}
      </div>
    </div>
  );
}
