import { useState, useEffect, useRef } from "react";

export const useDraggable = ({ initialX = 100, initialY = 100 }) => {
  // Posisi window saat ini
  const [position, setPosition] = useState({ x: initialX, y: initialY });

  // State internal untuk tracking mouse
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 }); // Posisi mouse saat mulai klik
  const windowStartPos = useRef({ x: 0, y: 0 }); // Posisi window saat mulai klik

  // Fungsi 1: Saat User menekan mouse di Header Window
  const handleMouseDown = (e) => {
    // Hanya klik kiri (button 0) yang boleh drag
    if (e.button !== 0) return;

    setIsDragging(true);

    // Simpan titik awal
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    windowStartPos.current = { ...position };

    // Mencegah teks ter-select saat dragging
    e.preventDefault();
  };

  // Fungsi 2: Saat User menggerakkan mouse (Global)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      // Hitung delta (perubahan jarak)
      const deltaX = e.clientX - dragStartPos.current.x;
      const deltaY = e.clientY - dragStartPos.current.y;

      // Update posisi window
      setPosition({
        x: windowStartPos.current.x + deltaX,
        y: windowStartPos.current.y + deltaY,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      // Pasang listener di window/document agar tidak lepas saat mouse bergerak cepat
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      // Wajib bersihkan listener (Cleanup Function)
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  return { position, handleMouseDown, isDragging };
};
