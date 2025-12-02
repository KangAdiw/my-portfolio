import React from "react";
import { RefreshCw, Image, User, Info, Monitor } from "lucide-react";
import { useOS } from "../../context/OSContext";
import { useSound } from "../../hooks/useSound";
import { AnimatePresence, motion } from "framer-motion"; // Tambah motion & AnimatePresence

// Component sekarang menerima props untuk visibility dan posisi
export const ContextMenu = ({ isVisible, position, onClose }) => {
  const { launchApp } = useOS();
  const { playSound } = useSound();

  // Wrapper Action
  const handleAction = (action) => {
    action();
    onClose(); // Tutup menu setelah aksi
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.1 }}
      // Kita tambahkan onMouseDown/onClick di menu itu sendiri agar tidak tertutup saat diklik
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-[9999] w-48 bg-os-panel/90 backdrop-blur-xl border border-os-border rounded-lg shadow-2xl py-1 origin-top-left"
      style={{ top: position.y, left: position.x }}
    >
      <MenuItem icon={RefreshCw} label="Refresh" onClick={() => handleAction(() => window.location.reload())} />
      <div className="h-[1px] bg-white/10 my-1 mx-2" />

      <MenuItem icon={Image} label="Change Wallpaper" onClick={() => handleAction(() => launchApp("settings"))} />
      <MenuItem icon={User} label="Personalize" onClick={() => handleAction(() => launchApp("about"))} />
      <div className="h-[1px] bg-white/10 my-1 mx-2" />

      <MenuItem icon={Monitor} label="Full Screen" onClick={() => handleAction(() => document.documentElement.requestFullscreen())} />
      <MenuItem icon={Info} label="System Info" onClick={() => handleAction(() => launchApp("terminal"))} />
    </motion.div>
  );
};

const MenuItem = ({ icon: Icon, label, onClick }) => (
  <button onClick={onClick} className="w-full px-3 py-2 flex items-center gap-3 text-left hover:bg-blue-600 transition-colors group">
    <Icon size={14} className="text-slate-400 group-hover:text-white" />
    <span className="text-sm text-slate-200 group-hover:text-white">{label}</span>
  </button>
);
