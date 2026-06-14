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
      className="relative w-screen h-screen overflow-hidden flex flex-col font-sans select-none"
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
