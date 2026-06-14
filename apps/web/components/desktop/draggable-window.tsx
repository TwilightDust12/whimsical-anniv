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
  icon?: React.ReactNode | string;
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
  const [position, setPosition] = useState({ x: 120, y: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);


  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    onFocus();
    if (isMaximized) return;
    setIsDragging(true);
    
    let clientX, clientY;
    if ('touches' in e && e.touches.length > 0) {
      clientX = (e as React.TouchEvent).touches[0]?.clientX || 0;
      clientY = (e as React.TouchEvent).touches[0]?.clientY || 0;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    dragStart.current = {
      x: clientX - position.x,
      y: clientY - position.y,
    };
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Center the window or keep it within bounds on smaller screens
      const startX = Math.min(120, Math.max(16, (window.innerWidth - 550) / 2));
      const startY = Math.min(80, Math.max(16, (window.innerHeight - 400) / 2));
      setPosition({ x: startX, y: startY });
    }
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      let clientX, clientY;
      if ('touches' in e && (e as TouchEvent).touches.length > 0) {
        clientX = (e as TouchEvent).touches[0]?.clientX || 0;
        clientY = (e as TouchEvent).touches[0]?.clientY || 0;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      setPosition({
        x: Math.max(0, clientX - dragStart.current.x),
        y: Math.max(0, clientY - dragStart.current.y),
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handlePointerMove);
      document.addEventListener("mouseup", handlePointerUp);
      document.addEventListener("touchmove", handlePointerMove, { passive: false });
      document.addEventListener("touchend", handlePointerUp);
    }

    return () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      document.removeEventListener("touchmove", handlePointerMove);
      document.removeEventListener("touchend", handlePointerUp);
    };
  }, [isDragging]);

  if (!isOpen) return null;


  return (
    <div
      ref={windowRef}
      onClick={onFocus}
      style={{
        position: "absolute",
        left: isMaximized ? 0 : `${position.x}px`,
        top: isMaximized ? 0 : `${position.y}px`,
        width: isMaximized ? "100%" : "min(550px, calc(100vw - 32px))",
        height: isMaximized ? "calc(100vh - 48px)" : "auto",
        zIndex: zIndex,
        transition: isDragging ? "none" : "all 0.15s ease-out",
      }}
      className="aero-glass animate-aero-pop flex flex-col rounded-xl select-none pointer-events-auto overflow-hidden shadow-2xl"
    >
      {/* Titlebar */}
      <div
        onMouseDown={handlePointerDown}
        onTouchStart={handlePointerDown}
        className="aero-glass-titlebar px-4 py-2.5 flex items-center justify-between cursor-move select-none"
      >
        <div className="flex items-center gap-2 text-white text-sm font-bold aero-text-shadow">
          <span>{icon}</span>
          <span>{title}</span>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-6 h-4 bg-white/20 hover:bg-white/40 border border-white/30 rounded text-white text-[9px] flex items-center justify-center shadow-inner cursor-pointer"
          >
            _
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-6 h-4 bg-white/20 hover:bg-white/40 border border-white/30 rounded text-white text-[9px] flex items-center justify-center shadow-inner cursor-pointer"
          >
            🔲
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-10 h-4 bg-gradient-to-b from-[#f05e5e] to-[#b81d1d] hover:brightness-125 border border-white/30 rounded text-white text-[10px] flex items-center justify-center shadow-inner font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Body Area */}
      <div className="bg-[#f0f8ff] border-t border-white/40 flex-1 overflow-auto min-h-[300px]">
        {children}
      </div>
    </div>
  );
}
