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
    { id: "timeline", title: "Our Memories", isOpen: false, isMinimized: false, isMaximized: false, icon: "/assets/explorer.ico" },
    { id: "photos", title: "Photo Gallery", isOpen: false, isMinimized: false, isMaximized: false, icon: "/assets/photo_gallery.ico" },
    { id: "media", title: "Music Player", isOpen: false, isMinimized: false, isMaximized: false, icon: "/assets/wmp.ico" },
    { id: "notepad", title: "love-letter.txt", isOpen: false, isMinimized: false, isMaximized: false, icon: "/assets/sticky_notes.ico" },
  ]);

  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [zIndices, setZIndices] = useState<Record<string, number>>({});
  const [timeStr, setTimeStr] = useState("");
  const [bubbles, setBubbles] = useState<{ id: number; left: number; size: number; delay: number }[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });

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
        backgroundImage: "url('/assets/asadal_stock_137.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="relative w-screen h-screen overflow-hidden flex flex-col font-sans select-none"
      onClick={() => {
        setIsStartMenuOpen(false);
        setContextMenu({ visible: false, x: 0, y: 0 });
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setContextMenu({ visible: true, x: e.clientX, y: e.clientY });
      }}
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
      <div className="flex-1 flex p-4 sm:p-6 justify-between gap-4 sm:gap-6 relative z-10 items-start overflow-hidden flex-wrap">
        {/* Left Desktop Shortcuts */}
        <div className="flex flex-col gap-6">
          {windows.map(w => (
            <button
              key={w.id}
              onClick={() => openWindow(w.id)}
              className="group flex flex-col items-center gap-1 w-24 text-center cursor-pointer select-none aero-icon"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl border border-white/50 transition flex items-center justify-center shadow-md backdrop-blur-sm">
                <img src={w.icon} alt={w.title} className="w-10 h-10 object-contain drop-shadow-lg" draggable={false} />
              </div>
              <span className="text-white text-xs font-bold select-none aero-text-shadow px-2 py-0.5 bg-black/20 rounded-md">
                {w.title}
              </span>
            </button>
          ))}
        </div>

        {/* Floating Desktop Windows */}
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
              icon={<img src={windows.find(w => w.id === "timeline")?.icon} className="w-4 h-4 object-contain" draggable={false} alt="icon" />}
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
              icon={<img src={windows.find(w => w.id === "photos")?.icon} className="w-4 h-4 object-contain" draggable={false} alt="icon" />}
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
              icon={<img src={windows.find(w => w.id === "media")?.icon} className="w-4 h-4 object-contain" draggable={false} alt="icon" />}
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
              icon={<img src={windows.find(w => w.id === "notepad")?.icon} className="w-4 h-4 object-contain" draggable={false} alt="icon" />}
            >
              <NotepadApp />
            </DraggableWindow>
        {/* Right Desktop Widgets */}

        {/* Right Desktop Widgets */}
        <DesktopWidgets />
      </div>

      {/* Taskbar Shell */}
      <div className="h-14 w-full aero-glass flex items-center justify-between px-3 select-none z-40 border-t border-white/40 overflow-x-auto gap-4">
        <div className="flex items-center gap-3">
          {/* Start Menu Container */}
          <div className="relative">
            {/* Start Orb button */}
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer text-xl aero-orb text-white aero-text-shadow font-bold p-1 hover:brightness-110 transition"
              onClick={(e) => {
                e.stopPropagation();
                setIsStartMenuOpen(prev => !prev);
                setContextMenu({ visible: false, x: 0, y: 0 });
              }}
            >
              <img src="/assets/start_orb.ico" alt="Start" className="w-full h-full object-contain" draggable={false} />
            </button>
              
            {/* Start Menu Overlay */}
            {isStartMenuOpen && (
              <div 
                className="absolute bottom-12 left-0 w-80 max-w-[calc(100vw-24px)] aero-glass border-[2px] border-white/50 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.6)] z-[999] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-200 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                {/* User Profile Header */}
                <div className="h-20 bg-gradient-to-r from-sky-500/80 to-blue-600/80 flex items-center px-4 gap-4 border-b border-white/30 backdrop-blur-xl">
                  <div className="w-12 h-12 rounded-lg bg-white/20 border-2 border-white flex items-center justify-center overflow-hidden shadow-inner">
                    <img src="/assets/IMG_1616.jpg" className="w-full h-full object-cover" alt="Profile" />
                  </div>
                  <span className="text-white font-bold text-lg aero-text-shadow">My Love</span>
                </div>
                
                {/* Apps List */}
                <div className="p-2 flex flex-col gap-1 bg-white/50 backdrop-blur-md">
                  {windows.map(w => (
                    <button 
                      key={w.id} 
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/60 hover:shadow-sm transition text-left group"
                      onClick={() => { openWindow(w.id); setIsStartMenuOpen(false); }}
                    >
                      <img src={w.icon} className="w-8 h-8 drop-shadow-md group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-slate-800 drop-shadow-sm">{w.title}</span>
                    </button>
                  ))}
                </div>
                
                {/* Bottom Bar */}
                <div className="h-10 bg-white/70 border-t border-white/50 flex items-center justify-end px-4 backdrop-blur-xl">
                   <button onClick={() => setIsLoggedIn(false)} className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-2 group transition-all">
                     <span className="w-3 h-3 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-[0_0_5px_rgba(239,68,68,0.8)] border border-white group-hover:shadow-[0_0_10px_rgba(239,68,68,1)]"></span>
                     Log Off
                   </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Active running tabs */}
          <div className="flex gap-2">
            {windows.filter(w => w.isOpen).map(w => (
              <button
                key={w.id}
                onClick={() => w.isMinimized ? openWindow(w.id) : minimizeWindow(w.id)}
                className={`px-3 py-1.5 text-xs rounded-lg transition duration-200 flex items-center gap-2 cursor-pointer aero-text-shadow ${focusedId === w.id && !w.isMinimized ? "bg-white/40 border border-white/60 font-bold text-white shadow-inner" : "bg-white/20 border border-white/30 text-white hover:bg-white/30"}`}
              >
                <img src={w.icon} className="w-4 h-4 object-contain" draggable={false} alt="icon" />
                <span>{w.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* System tray */}
        <div className="flex items-center gap-4 pr-3">
          <div className="flex items-center gap-2 drop-shadow-md text-white opacity-90">
            {/* WiFi Icon */}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm8.5-6.5c-2.3-2.3-5.3-3.5-8.5-3.5s-6.2 1.2-8.5 3.5l1.4 1.4c1.9-1.9 4.4-2.9 7.1-2.9s5.2 1 7.1 2.9l1.4-1.4zm3.5-3.5C20.8 7.8 16.5 6 12 6S3.2 7.8 0 11l1.4 1.4c2.8-2.8 6.6-4.4 10.6-4.4s7.8 1.6 10.6 4.4L24 11z"/></svg>
            {/* Battery Icon */}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 8h-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-2h2c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zM16 18H4V6h12v12z"/><path d="M6 10h8v4H6z"/></svg>
            {/* Volume Icon */}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          </div>
          <div className="aero-text-shadow text-white text-sm font-bold select-none tracking-wide">
            {timeStr}
          </div>
        </div>
      </div>

      {/* Right-click Context Menu */}
      {contextMenu.visible && (
        <div 
          className="fixed aero-glass border border-white/60 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-[9999] py-1.5 flex flex-col min-w-[200px] backdrop-blur-xl animate-in zoom-in-95 duration-100"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            className="text-left px-4 py-2 hover:bg-white/50 hover:text-blue-900 transition text-sm font-semibold text-slate-800 drop-shadow-sm flex items-center gap-3"
            onClick={() => window.location.reload()}
          >
            <span className="text-sky-600 text-lg">↻</span> Refresh
          </button>
          <div className="h-px bg-white/40 my-1 mx-2"></div>
          <button 
            className="text-left px-4 py-2 hover:bg-white/50 hover:text-blue-900 transition text-sm font-semibold text-slate-800 drop-shadow-sm flex items-center gap-3"
            onClick={() => { setContextMenu({ visible: false, x: 0, y: 0 }); alert("Background changed (simulate)!"); }}
          >
            <span className="text-pink-500 text-lg">🖼</span> Next Background
          </button>
          <button 
            className="text-left px-4 py-2 hover:bg-white/50 hover:text-blue-900 transition text-sm font-semibold text-slate-800 drop-shadow-sm flex items-center gap-3"
            onClick={() => setContextMenu({ visible: false, x: 0, y: 0 })}
          >
            <span className="text-yellow-500 text-lg">⚙</span> Personalize
          </button>
        </div>
      )}

      {/* Login Screen Overlay */}
      {!isLoggedIn && (
        <div className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-gradient-to-br from-sky-400 via-sky-200 to-sky-500 transition-opacity duration-1000 animate-in fade-in zoom-in-95">
          {/* Glowing Aura Background */}
          <div className="absolute inset-0 bg-[url('/assets/asadal_stock_137.jpg')] bg-cover bg-center opacity-40 blur-xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/20 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center gap-6 animate-aero-pop">
            {/* User Avatar */}
            <div className="relative group cursor-pointer" onClick={() => setIsLoggedIn(true)}>
              <div className="w-40 h-40 rounded-xl overflow-hidden border-[4px] border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.3)] aero-glass p-2 transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                <div className="w-full h-full bg-slate-200 rounded-lg flex items-center justify-center shadow-inner relative overflow-hidden">
                  <img src="/assets/IMG_1616.jpg" className="absolute inset-0 w-full h-full object-cover z-10" alt="Profile" />
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent z-20 pointer-events-none"></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <h1 className="text-5xl font-sans font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] tracking-tight">
                My Love
              </h1>
              <p className="text-xl text-white/80 font-medium tracking-wide drop-shadow-md">
                Click to login
              </p>
            </div>

            {/* Login Button */}
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="mt-8 px-12 py-3 aero-glass rounded-full border border-white/60 text-white font-bold text-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:scale-105 active:scale-95 transition-all overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400/50 via-white/30 to-sky-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>
              <span className="relative z-10 flex items-center gap-2 aero-text-shadow">
                Enter
                <svg className="w-5 h-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>

          <div className="absolute bottom-10 text-white/60 font-semibold tracking-widest text-sm uppercase drop-shadow-md">
            Frutiger Aero OS
          </div>
        </div>
      )}
    </div>
  );
}
