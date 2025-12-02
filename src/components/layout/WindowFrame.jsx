import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
// KOREKSI UTAMA: Ganti GripBoilerplate dengan MoreHorizontal
import { X, Minus, Square, MoreHorizontal } from "lucide-react";
import { useOS } from "../../context/OSContext";
import { useDraggable } from "../../hooks/useDraggable";
import { cn } from "../../lib/utils";
import { useSound } from "../../hooks/useSound";

export const WindowFrame = ({ app, children }) => {
  const { closeApp, minimizeApp, toggleMaximize, focusWindow, resizeWindow, activeWindowId, windows } = useOS();

  const { playSound } = useSound();

  const windowState = windows.find((w) => w.id === app.id);
  const isMaximized = windowState?.isMaximized;

  // --- LOGIC RESIZE ---
  const [isResizing, setIsResizing] = useState(false);
  const resizeRef = useRef({ startX: 0, startY: 0, startWidth: 0, startHeight: 0 });

  const handleResizeStart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);

    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidth: windowState.width,
      startHeight: windowState.height,
    };
  };

  useEffect(() => {
    const handleResizeMove = (e) => {
      if (!isResizing) return;

      const deltaX = e.clientX - resizeRef.current.startX;
      const deltaY = e.clientY - resizeRef.current.startY;

      const MIN_SIZE = 300;
      const newWidth = Math.max(MIN_SIZE, resizeRef.current.startWidth + deltaX);
      const newHeight = Math.max(200, resizeRef.current.startHeight + deltaY);

      resizeWindow(app.id, newWidth, newHeight);
    };

    const handleResizeEnd = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener("mousemove", handleResizeMove);
      window.addEventListener("mouseup", handleResizeEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleResizeMove);
      window.removeEventListener("mouseup", handleResizeEnd);
    };
  }, [isResizing, app.id, resizeWindow]);
  // --------------------

  const { position, handleMouseDown, isDragging } = useDraggable({
    initialX: windowState?.x || 100,
    initialY: windowState?.y || 100,
  });

  const isActive = activeWindowId === app.id;

  const handleMinimize = (e) => {
    e.stopPropagation();
    playSound("click");
    minimizeApp(app.id);
  };
  const handleMaximize = (e) => {
    e.stopPropagation();
    playSound("click");
    toggleMaximize(app.id);
  };
  const handleClose = (e) => {
    e.stopPropagation();
    playSound("click");
    closeApp(app.id);
  };

  if (windowState?.isMinimized) return null;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        x: isMaximized ? 0 : 0,
        y: isMaximized ? 0 : 0,
        width: isMaximized ? "100vw" : windowState?.width,
        height: isMaximized ? "100vh" : windowState?.height,
        borderRadius: isMaximized ? 0 : "0.75rem",
      }}
      transition={{ type: "spring", duration: 0.2, bounce: 0 }}
      style={{
        top: isMaximized ? 0 : position.y,
        left: isMaximized ? 0 : position.x,
        zIndex: windowState?.zIndex,
      }}
      className={cn(
        "fixed flex flex-col overflow-hidden border transition-shadow duration-300",
        isActive ? "border-os-border shadow-2xl shadow-black/50 bg-os-panel" : "border-os-border/50 shadow-xl shadow-black/20 bg-os-panel/90 grayscale-[0.2]",
        isMaximized && "pb-20"
      )}
      onMouseDown={() => focusWindow(app.id)}
    >
      {/* HEADER */}
      <div
        onMouseDown={!isMaximized ? handleMouseDown : undefined}
        onDoubleClick={handleMaximize}
        className={cn("h-10 px-3 flex items-center justify-between select-none shrink-0", isActive ? "bg-slate-700/50" : "bg-slate-800/50", !isMaximized && "cursor-default", !isMaximized && isDragging && "cursor-grabbing")}
      >
        <div className="flex items-center gap-2 text-sm text-os-text font-medium">
          <app.icon size={16} className="text-blue-400" />
          <span>{app.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleMinimize} className="p-1 hover:bg-white/10 rounded-md text-yellow-400 transition">
            <Minus size={14} />
          </button>
          <button onClick={handleMaximize} className="p-1 hover:bg-white/10 rounded-md text-green-400 transition">
            <Square size={12} fill={isMaximized ? "currentColor" : "none"} />
          </button>
          <button onClick={handleClose} className="p-1 hover:bg-red-500/80 rounded-md hover:text-white text-red-400 transition">
            <X size={14} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-auto bg-os-bg/50 relative scroll-smooth">
        {!isActive && <div className="absolute inset-0 bg-transparent z-10" />}
        {children}
      </div>

      {/* --- RESIZE HANDLE --- */}
      {!isMaximized && (
        <div onMouseDown={handleResizeStart} className="absolute bottom-0 right-0 w-6 h-6 cursor-nwse-resize z-50 flex items-center justify-center text-slate-500/50 hover:text-white transition-colors">
          {/* Menggunakan MoreHorizontal sebagai ikon grip */}
          <MoreHorizontal size={16} className="rotate-90" />
        </div>
      )}
    </motion.div>
  );
};
