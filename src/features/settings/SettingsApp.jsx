import React from "react";
import { useOS } from "../../context/OSContext";
import { cn } from "../../lib/utils";
import { Check } from "lucide-react";
import { WALLPAPERS } from "../../config/wallpapers";
import { useToast } from "../../context/ToastContext";

export const SettingsApp = () => {
  const { wallpaper, changeWallpaper } = useOS();
  const { addToast } = useToast();

  const handleChange = (id) => {
    changeWallpaper(id);
    addToast("Wallpaper updated successfully!", "success"); // <-- Panggil Toast
  };

  return (
    <div className="h-full w-full bg-os-bg text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-os-border shrink-0">
        <h2 className="text-2xl font-bold">Personalization</h2>
        <p className="text-slate-400 text-sm">Customize your desktop experience</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
        <h3 className="text-sm font-medium text-slate-300 mb-4 uppercase tracking-wider">Background</h3>

        <div className="grid grid-cols-2 gap-4 pb-10">
          {WALLPAPERS.map((wp) => {
            const isActive = wallpaper === wp.id;

            return (
              <button
                key={wp.id}
                onClick={() => handleChange(wp.id)}
                className={cn("group relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-200", isActive ? "border-blue-500 ring-2 ring-blue-500/20 scale-[1.02]" : "border-transparent hover:border-slate-500")}
              >
                {wp.type === "image" ? <img src={wp.thumb} alt={wp.name} className="w-full h-full object-cover" /> : <div className={`w-full h-full ${wp.thumb}`} />}

                <div className="absolute inset-x-0 bottom-0 p-2 bg-black/60 backdrop-blur-sm">
                  <span className="text-xs font-medium text-white">{wp.name}</span>
                </div>

                {isActive && (
                  <div className="absolute top-2 right-2 p-1 bg-blue-500 rounded-full shadow-lg">
                    <Check size={12} className="text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
