import { useCallback } from "react";

// Kita definisikan URL audio di luar hook agar tidak di-recreate setiap render
// Pro Tip: Ganti URL ini dengan file lokal '/sounds/click.mp3' nanti jika sudah siap file-nya
const SOUNDS = {
  // Bunyi "Tik" halus untuk klik UI
  click: new Audio("https://cdn.freesound.org/previews/256/256116_4486188-lq.mp3"),

  // Bunyi "Chime" untuk startup (mirip Windows/Mac)
  startup: new Audio("https://cdn.freesound.org/previews/415/415525_7109276-lq.mp3"),

  // Bunyi "Plop" untuk notifikasi/open app
  open: new Audio("https://cdn.freesound.org/previews/614/614563_13612760-lq.mp3"),
};

// Set volume default agar tidak kaget (0.0 - 1.0)
Object.values(SOUNDS).forEach((sound) => {
  sound.volume = 0.5;
});

export const useSound = () => {
  const playSound = useCallback((soundName) => {
    const audio = SOUNDS[soundName];
    if (audio) {
      // Reset waktu ke 0 agar bisa dimainkan berulang dengan cepat (rapid click)
      audio.currentTime = 0;

      // Promise catch untuk menangani error "Autoplay Policy" di browser
      audio.play().catch((err) => {
        console.warn("Audio play blocked by browser:", err);
      });
    }
  }, []);

  return { playSound };
};
