# Aero OS Desktop Anniversary Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully interactive, skeuomorphic, and glassmorphic Aero OS Desktop web application celebrating Cam and the June 15th anniversary using provided assets.

**Architecture:** A client-side state machine in `apps/web` managing draggable window components (Timeline, Photo Viewer, Media Player, Notepad), background bubble animation particles, interactive widgets, and taskbar z-indexing.

**Tech Stack:** Next.js 15, React, Tailwind CSS v4, HTML5 Audio API.

---

### Task 1: Asset Preparation & Setup
**Files:**
- Create: `apps/web/public/assets/` (directories for photos/audio)
- Modify: `.gitignore`

- [ ] **Step 1: Create public assets folder and copy files**
Run:
```bash
mkdir -p apps/web/public/assets
cp -r "/mnt/GamesAndStuff/Anniversary Website/site/assets/"* apps/web/public/assets/
```
Expected: All 30 files from `/mnt/GamesAndStuff/Anniversary Website/site/assets` are copied to `apps/web/public/assets/`.

- [ ] **Step 2: Add local superpowers directory to gitignore**
Modify `/home/twilight/next-monorepo/.gitignore` to ignore `.superpowers` directory:
```
# local superpowers brainstorm artifacts
.superpowers/
```

- [ ] **Step 3: Commit changes**
Run:
```bash
git add .gitignore
git commit -m "chore: copy assets and update gitignore"
```

---

### Task 2: CSS Styles for Aero Glass and Bubbles
**Files:**
- Modify: `packages/ui/src/styles/globals.css`

- [ ] **Step 1: Add custom utilities and animation definitions**
Add custom styling for glassmorphism, gloss gradients, text shadows, and floating bubbles animations.
```css
@theme inline {
  --color-aero-blue: #0078d7;
}

/* Glassmorphism Styles */
.aero-glass {
  background: linear-gradient(180deg, rgba(215, 235, 255, 0.3) 0%, rgba(215, 235, 255, 0.15) 100%);
  backdrop-filter: blur(20px) saturate(145%);
  -webkit-backdrop-filter: blur(20px) saturate(145%);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 
    0 0 0 1px rgba(0, 0, 0, 0.15),
    0 10px 25px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

.aero-glass-titlebar {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0) 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.aero-text-shadow {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 0 8px rgba(255, 255, 255, 0.6);
}

/* Floating Bubbles Animation */
@keyframes floatUp {
  0% {
    transform: translateY(100vh) scale(0.5);
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(-10vh) scale(1.2);
    opacity: 0;
  }
}

.aero-bubble {
  position: absolute;
  bottom: -50px;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.1) 40%, rgba(0, 212, 255, 0.2) 60%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50%;
  pointer-events: none;
  animation: floatUp 15s infinite linear;
}
```

- [ ] **Step 2: Verify compiling and commit**
Verify styling build by committing.
Run:
```bash
git add packages/ui/src/styles/globals.css
git commit -m "style: add aero-glass and bubbles CSS styles"
```

---

### Task 3: Implement Window Draggable System
**Files:**
- Create: `apps/web/components/desktop/draggable-window.tsx`

- [ ] **Step 1: Write Draggable Window Component**
Create a component that accepts `title`, `isOpen`, `onClose`, `onMinimize`, `onFocus`, `zIndex`, `defaultPosition`, and `children`. Handles cursor drag calculations natively.
```typescript
"use client";

import React, { useState, useRef, useEffect } from "react";

interface DraggableWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
  icon?: string;
}

export function DraggableWindow({
  title,
  isOpen,
  isMaximized,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children,
  icon = "📂",
}: DraggableWindowProps) {
  const [position, setPosition] = useState({ x: 100, y: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    if (isMaximized) return;
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPosition({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={windowRef}
      onClick={onFocus}
      style={{
        position: "absolute",
        left: isMaximized ? 0 : `${position.x}px`,
        top: isMaximized ? 0 : `${position.y}px`,
        width: isMaximized ? "100%" : "550px",
        height: isMaximized ? "calc(100vh - 48px)" : "auto",
        zIndex: zIndex,
        transition: isDragging ? "none" : "all 0.15s ease-out",
      }}
      className="aero-glass flex flex-col rounded-lg select-none"
    >
      {/* Titlebar */}
      <div
        onMouseDown={handleMouseDown}
        className="aero-glass-titlebar px-3 py-2 flex items-center justify-between rounded-t-lg cursor-move select-none"
      >
        <div className="flex items-center gap-2 text-white text-sm font-semibold aero-text-shadow">
          <span>{icon}</span>
          <span>{title}</span>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-6 h-4 bg-white/20 hover:bg-white/40 border border-white/30 rounded text-white text-[9px] flex items-center justify-center shadow-inner"
          >
            _
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-6 h-4 bg-white/20 hover:bg-white/40 border border-white/30 rounded text-white text-[9px] flex items-center justify-center shadow-inner"
          >
            🔲
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-10 h-4 bg-gradient-to-b from-[#f05e5e] to-[#b81d1d] hover:brightness-125 border border-black/30 rounded text-white text-[10px] flex items-center justify-center shadow-inner font-bold"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Body Area */}
      <div className="bg-[#fafafa] border border-black/15 m-[4px] rounded-b-md flex-1 p-4 overflow-auto min-h-[300px]">
        {children}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit implementation**
Run:
```bash
git add apps/web/components/desktop/draggable-window.tsx
git commit -m "feat: implement draggable window wrapper component"
```

---

### Task 4: Implement Windows Apps (Media Player, Photo Viewer, Explorer, Notepad)
**Files:**
- Create: `apps/web/components/desktop/apps/media-player.tsx`
- Create: `apps/web/components/desktop/apps/photo-viewer.tsx`
- Create: `apps/web/components/desktop/apps/explorer.tsx`
- Create: `apps/web/components/desktop/apps/notepad.tsx`

- [ ] **Step 1: Write Explorer (Milestone Timeline) Component**
Folder explorer style. Clicking folders reveals sweet milestone notes.
```typescript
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
    <div className="flex gap-4 h-full text-zinc-800 font-sans">
      <div className="w-1/3 border-r border-zinc-200 pr-2">
        <h4 className="font-semibold text-xs text-zinc-400 uppercase tracking-wider mb-2">Milestones</h4>
        <div className="flex flex-col gap-1">
          {MILESTONES.map((m, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`text-left text-sm p-2 rounded hover:bg-sky-100 flex items-center gap-2 transition ${selected === idx ? "bg-sky-200 font-medium" : ""}`}
            >
              <span>📂</span>
              <span>{m.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 pl-2">
        {selected !== null ? (
          <div className="flex flex-col gap-2 animation-fade-in">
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
```

- [ ] **Step 2: Write Photo Viewer (Gallery) Component**
Reads and shows the copied JPGs inside `public/assets`. Includes carousel slideshow.
```typescript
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
      <div className="relative w-full max-w-sm aspect-video bg-black rounded-lg overflow-hidden border border-zinc-300 shadow-md">
        <img
          src={`/assets/${IMAGES[currentIdx]}`}
          alt="Cam gallery"
          className="w-full h-full object-contain"
        />
      </div>
      
      {/* Photo Info and Navigation controls */}
      <div className="flex items-center gap-4">
        <button onClick={prevPhoto} className="px-3 py-1 bg-zinc-200 border border-zinc-300 hover:bg-zinc-300 rounded font-semibold text-sm">◀ Prev</button>
        <span className="text-xs text-zinc-500 font-mono">{currentIdx + 1} / {IMAGES.length}</span>
        <button onClick={nextPhoto} className="px-3 py-1 bg-zinc-200 border border-zinc-300 hover:bg-zinc-300 rounded font-semibold text-sm">Next ▶</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Write Media Player Component**
A skeuomorphic CD player playing `music.mp3` with play/pause state and a rotating CD graphic.
```typescript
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
      audioRef.current.play();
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
      <div className="relative w-36 h-36 bg-zinc-800 rounded-full flex items-center justify-center border-4 border-zinc-600 shadow-lg overflow-hidden">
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
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-magenta-500/10 to-yellow-500/10 mix-blend-screen"></div>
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
      <div className="w-full max-w-xs flex flex-col gap-2">
        <h4 className="text-center font-bold text-sky-800 text-sm">💿 Rico Blanco - Balisong</h4>
        {/* Progress Bar */}
        <div className="w-full bg-zinc-200 h-2 rounded-full overflow-hidden border border-zinc-300">
          <div style={{ width: `${progress}%` }} className="bg-sky-500 h-full transition-all duration-300"></div>
        </div>

        <button
          onClick={togglePlay}
          className="w-full py-2 bg-gradient-to-b from-[#e6f5ff] to-[#99ccff] border border-sky-600 hover:brightness-105 rounded font-bold text-[#003366] shadow-sm cursor-pointer"
        >
          {isPlaying ? "⏸ PAUSE" : "▶ PLAY MUSIC"}
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Write Notepad (Love Letter) Component**
Simulates basic Notepad utility. Contains a sweet letter to Cam.
```typescript
"use client";

import React, { useState } from "react";

const LETTER_TEXT = `Dear Cam,

Happy Anniversary! ❤️

I wanted to make something unique to celebrate us and how much you mean to me.
Looking back at the past two years, every single memory we've shared makes me smile.
I hope you love this little trip down memory lane!

Forever yours.`;

export function NotepadApp() {
  const [content, setContent] = useState(LETTER_TEXT);
  return (
    <div className="flex flex-col h-full font-mono text-xs text-green-950">
      <div className="border-b border-zinc-200 px-2 py-1 bg-zinc-100 flex gap-4 text-[10px] text-zinc-600 select-none">
        <span>File</span>
        <span>Edit</span>
        <span>Format</span>
        <span>Help</span>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full min-h-[200px] flex-1 p-2 focus:outline-none bg-white font-mono leading-relaxed"
      />
    </div>
  );
}
```

- [ ] **Step 5: Commit apps**
Run:
```bash
git add apps/web/components/desktop/apps/*.tsx
git commit -m "feat: implement Explorer, PhotoViewer, MediaPlayer, and Notepad apps"
```

---

### Task 5: Implement Sidebar Widgets
**Files:**
- Create: `apps/web/components/desktop/widgets/widgets.tsx`

- [ ] **Step 1: Write Calendar and Sticky Note components**
Build beautiful widgets that anchor on the right side of the screen.
```typescript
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
```

- [ ] **Step 2: Commit widgets**
Run:
```bash
git add apps/web/components/desktop/widgets/widgets.tsx
git commit -m "feat: add sticky note and calendar widgets"
```

---

### Task 6: Implement Desktop Workspace & Taskbar Shell
**Files:**
- Create: `apps/web/components/desktop/desktop-workspace.tsx`

- [ ] **Step 1: Write desktop environment orchestrator**
Tracks open/focused windows, background bubble animations, taskbar icons, system time clock, and start menu popup.
```typescript
"use client";

import React, { useState, useEffect } from "react";
import { DraggableWindow } from "./draggable-window";
import { ExplorerApp } from "./apps/explorer";
import { PhotoViewerApp } from "./apps/photo-viewer";
import { MediaPlayerApp } from "./apps/media-player";
import { NotepadApp } from "./apps/notepad";
import { DesktopWidgets } from "./widgets/widgets";

interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  icon: string;
}

export function DesktopWorkspace() {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: "timeline", title: "Our Memories", isOpen: false, isMinimized: false, isMaximized: false, icon: "📂" },
    { id: "photos", title: "Photo Gallery", isOpen: false, isMinimized: false, isMaximized: false, icon: "🖼️" },
    { id: "media", title: "Music Player", isOpen: false, isMinimized: false, isMaximized: false, icon: "💿" },
    { id: "notepad", title: "love-letter.txt", isOpen: false, isMinimized: false, isMaximized: false, icon: "📝" },
  ]);

  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [zIndices, setZIndices] = useState<Record<string, number>>({});
  const [timeStr, setTimeStr] = useState("");
  const [bubbles, setBubbles] = useState<{ id: number; left: number; size: number; delay: number }[]>([]);

  // Initialize bubbles
  useEffect(() => {
    const list = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 95,
      size: 15 + Math.random() * 40,
      delay: Math.random() * 10
    }));
    setBubbles(list);
  }, []);

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const openWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: true, isMinimized: false } : w));
    focusWindow(id);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const toggleMaximize = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const focusWindow = (id: string) => {
    setFocusedId(id);
    setZIndices(prev => {
      const maxZ = Object.values(prev).reduce((max, z) => Math.max(max, z), 10);
      return { ...prev, [id]: maxZ + 1 };
    });
  };

  return (
    <div
      style={{
        backgroundImage: "url('/assets/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="relative w-screen h-screen overflow-hidden flex flex-col font-sans"
    >
      {/* Animated Floating Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {bubbles.map(b => (
          <div
            key={b.id}
            style={{
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDelay: `${b.delay}s`,
            }}
            className="aero-bubble"
          />
        ))}
      </div>

      {/* Main Workspace Grid */}
      <div className="flex-1 flex p-6 justify-between gap-6 relative z-10 items-start">
        {/* Left Desktop Shortcuts */}
        <div className="flex flex-col gap-6">
          {windows.map(w => (
            <button
              key={w.id}
              onDoubleClick={() => openWindow(w.id)}
              onTouchEnd={() => openWindow(w.id)}
              className="group flex flex-col items-center gap-1.5 w-20 text-center cursor-pointer select-none"
            >
              <div className="w-12 h-12 bg-white/10 hover:bg-white/25 rounded-xl border border-white/20 group-hover:scale-105 transition flex items-center justify-center text-3xl shadow-sm backdrop-blur-[2px]">
                {w.icon}
              </div>
              <span className="text-white text-xs font-semibold select-none aero-text-shadow px-1 bg-black/10 rounded">
                {w.title}
              </span>
            </button>
          ))}
        </div>

        {/* Floating Desktop Windows */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <div className="relative w-full h-full pointer-events-auto">
            <DraggableWindow
              id="timeline"
              title="Our Memories"
              isOpen={windows.find(w => w.id === "timeline")?.isOpen && !windows.find(w => w.id === "timeline")?.isMinimized || false}
              isMaximized={windows.find(w => w.id === "timeline")?.isMaximized || false}
              zIndex={zIndices["timeline"] || 10}
              onClose={() => closeWindow("timeline")}
              onMinimize={() => minimizeWindow("timeline")}
              onMaximize={() => toggleMaximize("timeline")}
              onFocus={() => focusWindow("timeline")}
              icon="📂"
            >
              <ExplorerApp />
            </DraggableWindow>

            <DraggableWindow
              id="photos"
              title="Photo Gallery"
              isOpen={windows.find(w => w.id === "photos")?.isOpen && !windows.find(w => w.id === "photos")?.isMinimized || false}
              isMaximized={windows.find(w => w.id === "photos")?.isMaximized || false}
              zIndex={zIndices["photos"] || 10}
              onClose={() => closeWindow("photos")}
              onMinimize={() => minimizeWindow("photos")}
              onMaximize={() => toggleMaximize("photos")}
              onFocus={() => focusWindow("photos")}
              icon="🖼️"
            >
              <PhotoViewerApp />
            </DraggableWindow>

            <DraggableWindow
              id="media"
              title="Music Player"
              isOpen={windows.find(w => w.id === "media")?.isOpen && !windows.find(w => w.id === "media")?.isMinimized || false}
              isMaximized={windows.find(w => w.id === "media")?.isMaximized || false}
              zIndex={zIndices["media"] || 10}
              onClose={() => closeWindow("media")}
              onMinimize={() => minimizeWindow("media")}
              onMaximize={() => toggleMaximize("media")}
              onFocus={() => focusWindow("media")}
              icon="💿"
            >
              <MediaPlayerApp />
            </DraggableWindow>

            <DraggableWindow
              id="notepad"
              title="love-letter.txt"
              isOpen={windows.find(w => w.id === "notepad")?.isOpen && !windows.find(w => w.id === "notepad")?.isMinimized || false}
              isMaximized={windows.find(w => w.id === "notepad")?.isMaximized || false}
              zIndex={zIndices["notepad"] || 10}
              onClose={() => closeWindow("notepad")}
              onMinimize={() => minimizeWindow("notepad")}
              onMaximize={() => toggleMaximize("notepad")}
              onFocus={() => focusWindow("notepad")}
              icon="📝"
            >
              <NotepadApp />
            </DraggableWindow>
          </div>
        </div>

        {/* Right Desktop Widgets */}
        <DesktopWidgets />
      </div>

      {/* Taskbar Shell */}
      <div className="h-12 w-full aero-glass flex items-center justify-between px-3 select-none z-40 border-t border-white/40">
        <div className="flex items-center gap-2">
          {/* Start Orb button */}
          <button className="w-8 h-8 rounded-full bg-gradient-to-b from-sky-400 to-emerald-500 border border-white hover:brightness-110 shadow-md flex items-center justify-center cursor-pointer text-base">
            🌿
          </button>
          
          {/* Active running tabs */}
          <div className="flex gap-2">
            {windows.filter(w => w.isOpen).map(w => (
              <button
                key={w.id}
                onClick={() => w.isMinimized ? openWindow(w.id) : minimizeWindow(w.id)}
                className={`px-3 py-1 text-xs border rounded-md transition duration-150 flex items-center gap-1.5 cursor-pointer ${focusedId === w.id && !w.isMinimized ? "bg-white/35 border-white/50 font-semibold text-white" : "bg-white/10 border-white/20 text-white/80 hover:bg-white/20"}`}
              >
                <span>{w.icon}</span>
                <span>{w.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* System tray clock */}
        <div className="aero-text-shadow text-white text-xs font-semibold select-none pr-2">
          {timeStr}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit workspace**
Run:
```bash
git add apps/web/components/desktop/desktop-workspace.tsx
git commit -m "feat: complete workspace orchestrator and taskbar shell"
```

---

### Task 7: Integrate Desktop in Page
**Files:**
- Modify: `apps/web/app/page.tsx`

- [ ] **Step 1: Replace template page content with Desktop component**
Import and mount `DesktopWorkspace`.
```typescript
import { DesktopWorkspace } from "@/components/desktop/desktop-workspace";

export default function Page() {
  return (
    <main className="w-screen h-screen overflow-hidden">
      <DesktopWorkspace />
    </main>
  );
}
```

- [ ] **Step 2: Commit page**
Run:
```bash
git add apps/web/app/page.tsx
git commit -m "feat: update home page to render Aero desktop workspace"
```

---

### Task 8: Verification & Run App
- [ ] **Step 1: Run dev server**
Run:
```bash
npm run dev
```
Wait 2000ms. Check the site loads. Make sure the music player plays correctly, components drag smoothly, and the theme is completely readable.
