import React, { createContext, useContext, useState } from "react";
import { APP_CONFIG } from "../config/apps";

const OSContext = createContext();

export const OSProvider = ({ children }) => {
  // --- STATE MANAGEMENT ---

  // 1. Windows State: Menyimpan daftar aplikasi yang sedang berjalan
  // Struktur: { id, title, icon, x, y, width, height, isMinimized, isMaximized, zIndex }
  const [windows, setWindows] = useState([]);

  // 2. Active Window: Menyimpan ID window yang sedang fokus
  const [activeWindowId, setActiveWindowId] = useState(null);

  // 3. Wallpaper State: Menyimpan ID wallpaper pilihan user
  const [wallpaper, setWallpaper] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("os-wallpaper") || "default";
    }
    return "default";
  });

  // --- ACTIONS / LOGIC ---

  // Helper: Mencari Z-Index tertinggi agar window baru selalu di depan
  const getMaxZIndex = () => {
    if (windows.length === 0) return 10;
    return Math.max(...windows.map((w) => w.zIndex || 0));
  };

  // Fungsi: Mengganti Wallpaper & Simpan
  const changeWallpaper = (id) => {
    setWallpaper(id);
    localStorage.setItem("os-wallpaper", id);
  };

  // Fungsi: Mengubah Ukuran Window (Resizing)
  const resizeWindow = (appId, width, height) => {
    setWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, width, height } : w)));
  };

  // Fungsi: Fokuskan Window (Bawa ke depan)
  const focusWindow = (appId) => {
    setActiveWindowId(appId);
    setWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, zIndex: getMaxZIndex() + 1 } : w)));
  };

  // Fungsi: Toggle Maximize (Full Screen)
  const toggleMaximize = (appId) => {
    setWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, isMaximized: !w.isMaximized } : w)));
    focusWindow(appId);
  };

  // Fungsi: Buka Aplikasi
  const launchApp = (appId) => {
    const existingWindow = windows.find((w) => w.id === appId);

    if (existingWindow) {
      // Jika sudah buka: Fokuskan & Restore jika minimized
      focusWindow(appId);
      if (existingWindow.isMinimized) {
        setWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, isMinimized: false } : w)));
      }
    } else {
      // Jika belum buka: Buat window baru
      const appConfig = APP_CONFIG.find((app) => app.id === appId);

      if (!appConfig) return;

      const newWindow = {
        id: appId,
        title: appConfig.title,
        icon: appConfig.icon,

        // Inisialisasi Ukuran dari APP_CONFIG
        width: appConfig.defaultWidth,
        height: appConfig.defaultHeight,

        isMinimized: false,
        isMaximized: false,
        zIndex: getMaxZIndex() + 1,
        // Posisi Cascade (bertingkat)
        x: 100 + windows.length * 30,
        y: 50 + windows.length * 30,
      };

      setWindows((prev) => [...prev, newWindow]);
      setActiveWindowId(appId);
    }
  };

  // Fungsi: Tutup Aplikasi
  const closeApp = (appId) => {
    setWindows((prev) => prev.filter((w) => w.id !== appId));
    if (activeWindowId === appId) {
      setActiveWindowId(null);
    }
  };

  // Fungsi: Minimize Aplikasi
  const minimizeApp = (appId) => {
    setWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, isMinimized: true } : w)));
    setActiveWindowId(null);
  };

  return (
    <OSContext.Provider
      value={{
        // State
        windows,
        activeWindowId,
        wallpaper,

        // Actions
        launchApp,
        closeApp,
        minimizeApp,
        toggleMaximize,
        resizeWindow, // <-- Fungsi Resize
        focusWindow,
        changeWallpaper,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (context === undefined) {
    throw new Error("useOS must be used within an OSProvider");
  }
  return context;
};
