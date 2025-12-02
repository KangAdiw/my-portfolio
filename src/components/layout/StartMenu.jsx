import React from "react";
import { createPortal } from "react-dom"; // <-- Import Penting
import { motion, AnimatePresence } from "framer-motion";
import { Power } from "lucide-react";
import { APP_CONFIG } from "../../config/apps";
import { useOS } from "../../context/OSContext";
import { cn } from "../../lib/utils";

export const StartMenu = ({ isOpen, onClose }) => {
  const { launchApp } = useOS();

  // Jika menu tidak aktif, jangan render apapun
  if (!isOpen) return null;

  // Kita gunakan Portal untuk merender menu langsung ke 'document.body'
  // Ini memastikan Overlay menutupi SELURUH layar, bukan cuma taskbar
  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* 1. Transparent Overlay (Full Screen Click Handler) */}
          <div
            className="fixed inset-0 z-[9998] bg-transparent"
            onClick={onClose}
            // onContextMenu juga ditutup biar ga aneh kalau klik kanan
            onContextMenu={(e) => {
              e.preventDefault();
              onClose();
            }}
          />

          {/* 2. Menu Container */}
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              // Posisi FIXED relatif terhadap layar monitor
              // Ubah 'left-4' jadi 'left-1/2 -translate-x-1/2' kalau mau menu di tengah
              "fixed bottom-24 left-1/2 -translate-x-1/2 w-80 z-[9999]",
              "bg-os-panel/80 backdrop-blur-xl border border-os-border",
              "rounded-xl shadow-2xl shadow-black/50 overflow-hidden",
              "flex flex-col"
            )}
          >
            {/* Header: User Profile */}
            <div className="p-4 border-b border-os-border/50 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg">
                  <span className="font-bold text-lg">DE</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Dev Expert</h4>
                  <p className="text-xs text-slate-400">Administrator</p>
                </div>
              </div>
            </div>

            {/* Body: App Grid */}
            <div className="p-4 grid grid-cols-4 gap-4">
              {APP_CONFIG.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    launchApp(app.id);
                    onClose();
                  }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="p-3 rounded-xl bg-white/5 group-hover:bg-blue-600/20 group-hover:scale-105 transition-all duration-200">
                    <app.icon size={20} className="text-slate-200 group-hover:text-blue-400" />
                  </div>
                  <span className="text-[10px] text-slate-400 group-hover:text-white truncate w-full text-center">{app.title}</span>
                </button>
              ))}
            </div>

            {/* Footer: Power Actions */}
            <div className="p-3 bg-black/20 border-t border-os-border/50 flex justify-between items-center px-6">
              <span className="text-xs text-slate-500">System v1.0.0</span>

              <button onClick={() => window.location.reload()} className="p-2 hover:bg-red-500/20 rounded-lg group transition-colors" title="Shut Down / Restart">
                <Power size={18} className="text-slate-400 group-hover:text-red-400" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body // <-- Ini target Portal-nya (Body HTML)
  );
};
