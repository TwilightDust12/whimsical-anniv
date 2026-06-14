"use client";

import React, { useState } from "react";

const MILESTONES = [
  { date: "June 15, 2024", title: "First Meeting", desc: "Not really first meeting but, it was when you were done hanging out with your friends and I just got done with working out from the gym and you wanted to meet before you went home. Honestly I was so conscious of myself because I might've smelled. When I saw you that day, my heart skipped a beat, and you were so pretty. You kicked me for looking at you too much and honestly I found that cute. I love you, my cam.", icon: "✨" },
  { date: "August 2024", title: "First Date", desc: "This is where we first kissed, i was so nervous that i almost froze. It was the photobooth picture. That day was so sweet and full of laughter and fun.", icon: "☕", video: "/assets/first date.mp4" },
  { date: "May 16, 2026", title: "11 Months!", desc: "This was the first time we actually went out using the motorcycle. I was so nervous. I had so much fun with you that day. I love you so much. Let's do it again, okay?", icon: "❄️", video: "/assets/11 months.MOV" },
  { date: "June 15, 2026", title: "First Year Anniversary", desc: "It's actually been a year. This is so cool! I want to make more memories together. You mean so much to me and I want you to be my last. I want to marry you someday, and have a nice life together. I want to grow old with you, and I will always stay with you through ups and downs, lefts and rights. I love you, my cam.", icon: "❤️" }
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
              <img src="/assets/explorer.ico" alt="folder" className="w-4 h-4 object-contain" draggable={false} />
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
            {MILESTONES[selected].video && (
              <video 
                src={MILESTONES[selected].video} 
                controls 
                className="mt-3 rounded-lg shadow border border-black/10 max-h-56 object-contain bg-zinc-100"
              />
            )}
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
