import React, { useState, useEffect } from "react";
import { cn } from "../../lib/utils";

export const ClockWidget = () => {
  const [time, setTime] = useState(new Date());

  // Effect: Update waktu setiap 1 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup saat komponen hilang (penting buat performa)
    return () => clearInterval(timer);
  }, []);

  // Format Waktu (HH:MM)
  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // Format 24 Jam biar terlihat lebih 'Tech'
    });
  };

  // Format Tanggal (Hari, DD Bulan YYYY)
  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    // Posisi Fixed di pojok kanan atas
    <div
      className={cn(
        "fixed top-8 right-8 z-0 pointer-events-none select-none text-right",
        // Animasi Fade In
        "animate-in fade-in slide-in-from-top-4 duration-1000"
      )}
    >
      {/* Jam Besar */}
      <h1 className="text-6xl font-black text-white/90 tracking-tighter drop-shadow-2xl">{formatTime(time)}</h1>

      {/* Tanggal Kecil */}
      <p className="text-xl font-medium text-blue-200/80 mt-1 uppercase tracking-widest">{formatDate(time)}</p>
    </div>
  );
};
