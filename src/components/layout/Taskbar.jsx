import React, { useState } from "react";
import { motion } from "framer-motion";
import { APP_CONFIG } from "../../config/apps";
import { useOS } from "../../context/OSContext";
import { cn } from "../../lib/utils";
import { Grip } from "lucide-react";
import { StartMenu } from "./StartMenu";
import { useSound } from "../../hooks/useSound"; // <-- Import Hook Sound

export const Taskbar = () => {
  const { windows, activeWindowId, launchApp } = useOS();
  const [isStartOpen, setIsStartOpen] = useState(false);
  const { playSound } = useSound(); // <-- Init Hook

  // Wrapper: Bunyi dulu, baru buka app
  const handleAppClick = (appId) => {
    playSound("click");
    launchApp(appId);
  };

  // Wrapper: Bunyi dulu, baru toggle menu
  const toggleStartMenu = () => {
    playSound("click");
    setIsStartOpen(!isStartOpen);
  };

  return (
    <>
      <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn("flex items-center gap-2 px-3 py-2 pointer-events-auto", "bg-os-panel/60 backdrop-blur-md border border-os-border/50", "rounded-2xl shadow-2xl shadow-black/50")}
        >
          {/* TOMBOL START MENU */}
          <div className="relative">
            <StartMenu isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} />

            <button
              onClick={toggleStartMenu} // <-- Pakai wrapper baru
              className={cn("p-3 rounded-xl transition-all duration-300 group", isStartOpen ? "bg-blue-600 shadow-lg shadow-blue-600/20" : "hover:bg-white/10")}
            >
              <Grip size={24} className={cn("transition-transform duration-300", isStartOpen ? "text-white rotate-90" : "text-slate-200 group-hover:rotate-90")} />
            </button>
          </div>

          <div className="w-[1px] h-8 bg-os-border/50 mx-1" />

          {/* APP ICONS */}
          {APP_CONFIG.map((app) => {
            const isOpen = windows.find((w) => w.id === app.id);
            const isActive = activeWindowId === app.id;

            return (
              <DockItem
                key={app.id}
                app={app}
                isOpen={isOpen}
                isActive={isActive}
                onClick={() => handleAppClick(app.id)} // <-- Pakai wrapper baru
              />
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

const DockItem = ({ app, isOpen, isActive, onClick }) => {
  const Icon = app.icon;

  return (
    <div className="relative group flex flex-col items-center gap-1">
      <span className="absolute -top-10 px-2 py-1 bg-os-panel border border-os-border text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none text-slate-200">{app.title}</span>

      <motion.button
        whileHover={{ scale: 1.2, y: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        className={cn("p-3 rounded-xl transition-all duration-300", isActive ? "bg-white/20 shadow-inner" : "hover:bg-white/10", "flex items-center justify-center")}
      >
        <Icon size={24} className={cn("transition-colors", isActive ? "text-blue-400" : "text-slate-200")} />
      </motion.button>

      <div className={cn("w-1 h-1 rounded-full bg-blue-400 absolute -bottom-1 transition-all duration-300", isOpen ? "opacity-100 scale-100" : "opacity-0 scale-0")} />
    </div>
  );
};
