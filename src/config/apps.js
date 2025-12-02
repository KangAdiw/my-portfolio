import { User, Code, Terminal, Mail, Settings } from "lucide-react";

// Ini adalah daftar aplikasi yang terinstall di OS kamu
export const APP_CONFIG = [
  {
    id: "about",
    title: "About Me",
    icon: User, // Kita simpan referensi komponen Icon di sini
    defaultWidth: 500,
    defaultHeight: 400,
  },
  {
    id: "projects",
    title: "My Projects",
    icon: Code,
    defaultWidth: 800,
    defaultHeight: 600,
  },
  {
    id: "contact",
    title: "Contact",
    icon: Mail,
    defaultWidth: 400,
    defaultHeight: 500,
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: Terminal,
    defaultWidth: 600,
    defaultHeight: 400,
  },
  {
    id: "settings", // <-- APP BARU
    title: "Settings",
    icon: Settings, // Icon Gear
    defaultWidth: 600,
    defaultHeight: 500,
  },
];
