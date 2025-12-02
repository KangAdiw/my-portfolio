import React from "react";
import { Github, Mail, Linkedin, Download, MapPin, GraduationCap } from "lucide-react";

export const MobileFallback = () => {
  return (
    <div className="h-screen w-screen bg-slate-950 text-white p-4 flex flex-col items-center justify-start overflow-y-auto">
      {/* HEADER & WARNING */}
      <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl text-center w-full mt-8 mb-6">
        <p className="font-semibold text-xl text-blue-400">DevOS Mobile View</p>
        <p className="text-sm text-slate-400 mt-1">⚠️ This is a simplified fallback. Please view on a desktop to experience the full Web OS.</p>
      </div>

      {/* PROFILE CARD (The essential content) */}
      <div className="bg-os-panel border border-os-border p-6 rounded-2xl shadow-2xl max-w-md w-full mb-8">
        {/* Avatar & Title */}
        <div className="flex flex-col items-center">
          <img src="https://ui-avatars.com/api/?name=Dev+Expert&background=0f172a&color=3b82f6&size=128" alt="Profile" className="w-20 h-20 rounded-full border-2 border-blue-500 shadow-lg" />
          <h1 className="text-xl font-bold mt-3 text-white">Frontend Engineer</h1>
          <p className="text-sm text-slate-400">Fresh Graduate | React Enthusiast</p>
        </div>

        <hr className="my-4 border-os-border" />

        {/* Bio Summary & Status */}
        <div className="space-y-3">
          <div className="flex items-center text-slate-300 text-sm">
            <GraduationCap size={16} className="mr-2 text-blue-400" />
            Sistem Informasi (Skripsi: Posyandu & Decision Tree)
          </div>
          <div className="flex items-center text-slate-300 text-sm">
            <MapPin size={16} className="mr-2 text-blue-400" />
            Jakarta, Indonesia
          </div>
          <p className="text-slate-300 text-sm mt-4">Spesialisasi dalam membangun UI/UX kompleks dan performant menggunakan React, Tailwind, dan Framer Motion.</p>
        </div>

        <hr className="my-4 border-os-border" />

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3">
          {/* DOWNLOAD CV BUTTON (The most important action) */}
          <a
            href="/resume.pdf" // Pastikan file CV ada di folder public/
            target="_blank"
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-md font-semibold rounded-lg flex items-center justify-center transition shadow-lg shadow-blue-600/30"
          >
            <Download size={18} className="mr-2" /> Download Resume (PDF)
          </a>

          {/* Social Links */}
          <div className="flex justify-around gap-2 mt-2">
            <a href="https://github.com/KangAdiw" className="p-3 bg-slate-800/50 rounded-full hover:bg-slate-700 transition text-slate-300">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/adi-mubarok-a03038319" className="p-3 bg-slate-800/50 rounded-full hover:bg-slate-700 transition text-slate-300">
              <Linkedin size={20} />
            </a>
            <a href="mailto:adimubarok1999@gmail.com" className="p-3 bg-slate-800/50 rounded-full hover:bg-slate-700 transition text-slate-300">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
