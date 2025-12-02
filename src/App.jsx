import React, { useState, useEffect, Suspense, lazy } from "react";
import { useSound } from "./hooks/useSound";
import { AnimatePresence } from "framer-motion"; // <-- Import AnimatePresence

// --- Context & Config ---
import { useOS } from "./context/OSContext";
import { APP_CONFIG } from "./config/apps";
import { WALLPAPERS } from "./config/wallpapers";

// --- Layout Components ---
import { Taskbar } from "./components/layout/Taskbar";
import { WindowFrame } from "./components/layout/WindowFrame";
import { ClockWidget } from "./components/layout/ClockWidget";
import { BootScreen } from "./components/layout/BootScreen";
import { MobileFallback } from "./components/layout/MobileFallback";
import { ContextMenu } from "./components/layout/ContextMenu"; // <-- Component Menu

// --- LAZY LOAD FEATURES ---
const TerminalApp = lazy(() => import("./features/terminal/TerminalApp").then((module) => ({ default: module.TerminalApp })));
const AboutApp = lazy(() => import("./features/portfolio/AboutApp").then((module) => ({ default: module.AboutApp })));
const ProjectsApp = lazy(() => import("./features/portfolio/ProjectsApp").then((module) => ({ default: module.ProjectsApp })));
const ContactApp = lazy(() => import("./features/contact/ContactApp").then((module) => ({ default: module.ContactApp })));
const SettingsApp = lazy(() => import("./features/settings/SettingsApp").then((module) => ({ default: module.SettingsApp })));

// Loading Spinner
const AppLoading = () => (
  <div className="h-full w-full flex flex-col items-center justify-center bg-os-panel text-slate-400">
    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2" />
    <span className="text-xs font-mono">Initializing module...</span>
  </div>
);

export default function App() {
  const { windows, wallpaper } = useOS();
  const [isBooting, setIsBooting] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const { playSound } = useSound();

  // --- STATE BARU UNTUK CONTEXT MENU ---
  const [isContextMenuVisible, setIsContextMenuVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  // -------------------------------------

  const [audioUnlocked, setAudioUnlocked] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // FUNGSI BARU: Handle Klik Kanan
  const handleDesktopContextMenu = (e) => {
    // Escape Hatch: Izinkan Inspect Element
    if (e.ctrlKey || e.altKey || e.metaKey) {
      return;
    }

    e.preventDefault(); // Matikan menu browser

    // Hitung posisi dan tampilkan menu
    let x = e.clientX;
    let y = e.clientY;
    if (x + 200 > window.innerWidth) x = window.innerWidth - 200;
    if (y + 200 > window.innerHeight) y = window.innerHeight - 200;

    setContextMenuPosition({ x, y });
    setIsContextMenuVisible(true);
  };

  // FUNGSI BARU: Handle Klik Kiri di Desktop (untuk menutup menu)
  const handleDesktopClick = () => {
    setIsContextMenuVisible(false);
  };

  const handleBootComplete = () => {
    setIsBooting(false);
    if (audioUnlocked) {
      playSound("startup");
    }
  };

  const handleUnlockAudio = () => {
    if (!audioUnlocked) {
      playSound("click");
      setAudioUnlocked(true);
    }
  };

  const currentWallpaper = WALLPAPERS.find((w) => w.id === wallpaper) || WALLPAPERS[0];

  const renderAppContent = (appId) => {
    switch (appId) {
      case "about":
        return <AboutApp />;
      case "projects":
        return <ProjectsApp />;
      case "terminal":
        return <TerminalApp />;
      case "settings":
        return <SettingsApp />;
      case "contact":
        return <ContactApp />;
      default:
        return <div className="p-4 text-red-400 font-mono">Error: Module not found.</div>;
    }
  };

  if (isMobile) return <MobileFallback />;

  return (
    <>
      {/* Context Menu Global Container (Harus di atas semuanya) */}
      <AnimatePresence>
        <ContextMenu
          isVisible={isContextMenuVisible}
          position={contextMenuPosition}
          onClose={handleDesktopClick} // Gunakan fungsi klik kiri untuk menutup
        />
      </AnimatePresence>

      {isBooting && <BootScreen onComplete={handleBootComplete} />}

      {/* Main Desktop Environment */}
      <div
        className="h-screen w-screen overflow-hidden relative transition-all duration-500 bg-cover bg-center"
        style={{
          backgroundImage: currentWallpaper.type === "image" ? `url(${currentWallpaper.value})` : "none",
        }}
        // ATTACH LISTENERS KE CONTAINER DESKTOP UTAMA
        onContextMenu={handleDesktopContextMenu} // <-- KLIK KANAN
        onClick={handleDesktopClick} // <-- KLIK KIRI (Tutup menu)
        onMouseDown={handleUnlockAudio} // <-- UNLOCK AUDIO
        onKeyDown={handleUnlockAudio}
      >
        {currentWallpaper.type === "gradient" && <div className={`absolute inset-0 -z-10 ${currentWallpaper.value}`} />}
        <div className="absolute inset-0 bg-black/20 pointer-events-none -z-0" />

        {!isBooting && <ClockWidget />}

        <main className="absolute inset-0 z-0">
          {windows.map((window) => {
            const appConfig = APP_CONFIG.find((app) => app.id === window.id);
            if (!appConfig) return null;

            return (
              <WindowFrame key={window.id} app={appConfig}>
                <Suspense fallback={<AppLoading />}>{renderAppContent(window.id)}</Suspense>
              </WindowFrame>
            );
          })}
        </main>

        {!isBooting && <Taskbar />}
      </div>
    </>
  );
}
