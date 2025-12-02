import React from "react";
import { MapPin, Briefcase, Calendar, GraduationCap } from "lucide-react";

export const AboutApp = () => {
  return (
    <div className="h-full w-full bg-os-panel text-os-text overflow-y-auto custom-scrollbar">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-r from-emerald-600 to-teal-600 relative">
        <div className="absolute -bottom-10 left-6">
          <img src="/images/profile.jpeg" alt="Profile" className="w-24 h-24 rounded-full border-4 border-os-panel shadow-lg" />
        </div>
      </div>

      <div className="mt-12 px-6 pb-6">
        <h1 className="text-2xl font-bold text-white">Adi Mubarok</h1>
        <p className="text-os-muted">Frontend Engineer |Fresh Graduate | React Enthusiast</p>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-3 mt-4 text-sm">
          <div className="flex items-center gap-1 text-slate-300">
            <GraduationCap size={14} /> Information Systems
          </div>
          <div className="flex items-center gap-1 text-slate-300">
            <MapPin size={14} /> Indonesia
          </div>
          <div className="flex items-center gap-1 text-green-400 border border-green-500/30 bg-green-500/10 px-2 py-0.5 rounded-full text-xs">
            <Briefcase size={12} className="mr-1" /> Open for Work
          </div>
        </div>

        <hr className="my-6 border-os-border" />

        {/* Bio Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">About Me</h3>
          <p className="text-slate-300 leading-relaxed text-sm">
            Halo! Saya adalah <b>Fresh Graduate</b> yang memiliki minat kuat di bidang Frontend Development. Selama studi, saya aktif membangun aplikasi web yang interaktif, responsif, dan berorientasi pada pengalaman pengguna.
          </p>
          <p className="text-slate-300 leading-relaxed text-sm">
            Proyek terakhir saya adalah membangun <b>Sistem Informasi Posyandu</b> menggunakan Laravel 12 dan algoritma Decision Tree untuk prediksi gizi balita. Saat ini, saya sedang mendalami ekosistem React (Vite, Tailwind, Framer
            Motion) untuk mencapai level Expert.
          </p>
        </div>

        {/* Tombol Download CV */}
        <div className="mt-6">
          <button onClick={() => window.open("/resume.pdf", "_blank")} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 ...">
            Download Resume (PDF)
          </button>
        </div>

        <hr className="my-6 border-os-border" />

        {/* Tech Stack */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Core Skills</h3>
          <div className="flex flex-wrap gap-2">
            {["React", "Laravel 12", "Tailwind CSS", "JavaScript (ES6+)", "Git", "Framer Motion", "MySQL"].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-blue-300 cursor-default hover:bg-slate-700 transition">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
