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

  if (!isOpen) return null;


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
      className="aero-glass animate-aero-pop flex flex-col rounded-xl select-none pointer-events-auto overflow-hidden shadow-2xl"
    >
      {/* Titlebar */}
      <div
        onMouseDown={handleMouseDown}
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
