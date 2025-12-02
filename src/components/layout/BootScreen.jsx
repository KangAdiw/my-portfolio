import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const BOOT_TEXTS = ["Initializing Kernel v1.0.0...", "Loading Memory Modules...", "Mounting Volumes: /dev/sda1 [OK]", "Verifying User Permissions...", "Loading GUI Environment...", "Starting DevOS Service...", "System Ready."];

export const BootScreen = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Logika mengetik baris per baris
    let currentLine = 0;

    const textInterval = setInterval(() => {
      if (currentLine < BOOT_TEXTS.length) {
        setLines((prev) => [...prev, BOOT_TEXTS[currentLine]]);
        currentLine++;
      } else {
        clearInterval(textInterval);
      }
    }, 400); // Muncul setiap 400ms

    // Logika Loading Bar di bawah
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 800); // Tunggu sebentar sebelum masuk desktop
          return 100;
        }
        return prev + 2; // Kecepatan loading bar
      });
    }, 30);

    return () => {
      clearInterval(textInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[99999] flex flex-col justify-between p-8 font-mono text-green-500 selection:bg-green-500 selection:text-black">
      {/* Area Teks Terminal */}
      <div className="flex-1 space-y-1 overflow-hidden">
        {lines.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
            <span className="text-blue-500">[SYSTEM]</span>
            <span>{line}</span>
          </motion.div>
        ))}
        {/* Kursip kedip-kedip di baris terakhir */}
        <div className="animate-pulse">_</div>
      </div>

      {/* Footer Loading Bar */}
      <div className="w-full max-w-md mx-auto space-y-2">
        <div className="flex justify-between text-xs text-slate-500 uppercase tracking-widest">
          <span>Boot Sequence</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};
