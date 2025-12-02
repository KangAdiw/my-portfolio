import React from "react";
import { ProjectCard } from "./ProjectCard";

// DATA ASLI DENGAN GAMBAR (Updated)
const PROJECTS_DATA = [
  {
    id: 1,
    title: "Sistem Informasi Posyandu",
    desc: "Aplikasi skripsi berbasis Web untuk prediksi status gizi balita menggunakan Algoritma Decision Tree.",
    stack: ["Laravel 12", "Decision Tree", "Bootstrap", "MySQL"],
    // Placeholder image untuk Data/Medical Dashboard
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    status: "Thesis",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: 2,
    title: "Custom E-Commerce",
    desc: "Platform jual beli online pesanan klien. Full fitur: katalog, keranjang belanja, dan manajemen order.",
    stack: ["React", "Tailwind CSS", "Node.js", "Payment Gateway"],
    // Placeholder image untuk E-commerce interface
    imageUrl: "https://images.unsplash.com/photo-1556742049-0c29bf3811f5?q=80&w=2070&auto=format&fit=crop",
    status: "Freelance",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: 3,
    title: "Alumni Cash System",
    desc: "Aplikasi manajemen kas alumni kompleks dengan Admin Dashboard interaktif dan laporan keuangan.",
    stack: ["React", "Tailwind CSS", "Recharts", "Supabase"],
    // Placeholder image untuk Finance Dashboard
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    status: "In Progress",
    demoUrl: "#",
    repoUrl: "https://github.com/KangAdiw/alumni-cash-app.git",
  },
  {
    id: 4,
    title: "Karang Taruna Bojongraas",
    desc: "Branding identity dan desain logo untuk organisasi kepemudaan. Fokus pada filosofi komunitas.",
    stack: ["Design", "Branding", "Community"],
    // Placeholder image untuk Community/Teamwork
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932&auto=format&fit=crop",
    status: "Organization",
    demoUrl: "#",
    repoUrl: "#",
  },
];

export const ProjectsApp = () => {
  return (
    <div className="h-full w-full bg-os-bg flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="h-12 border-b border-os-border flex items-center px-4 bg-os-panel shrink-0">
        <div className="text-sm text-slate-400">
          <span className="text-slate-500">Computer</span> / <span className="text-white">My Projects</span>
        </div>
        <div className="ml-auto text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{PROJECTS_DATA.length} items found</div>
      </div>

      {/* Grid Content Area */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};
