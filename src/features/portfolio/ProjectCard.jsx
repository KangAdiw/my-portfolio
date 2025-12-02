import React from "react";
import { Github, ExternalLink, Folder } from "lucide-react";

export const ProjectCard = ({ project }) => {
  return (
    <div className="group relative bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
      {/* 1. Project Thumbnail Area */}
      <div className="h-40 w-full relative overflow-hidden bg-slate-900">
        {project.imageUrl ? (
          // JIKA ADA GAMBAR: Tampilkan Image dengan efek zoom saat hover
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        ) : (
          // FALLBACK JIKA TIDAK ADA GAMBAR: Tampilkan Gradient & Icon Folder (seperti sebelumnya)
          <div className={`w-full h-full bg-gradient-to-br ${project.color || "from-slate-700 to-slate-900"} flex items-center justify-center`}>
            <Folder size={48} className="text-white/20 group-hover:scale-110 transition-transform duration-500" />
          </div>
        )}

        {/* Overlay Gelap di bawah Badge agar tulisan terbaca jelas */}
        <div className="absolute top-0 right-0 p-4 bg-gradient-to-bl from-black/60 to-transparent">
          {/* Badge Status */}
          <div className="px-2 py-1 bg-black/40 backdrop-blur-sm rounded text-xs text-white font-medium border border-white/10">{project.status}</div>
        </div>
      </div>

      {/* 2. Project Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors truncate">{project.title}</h3>
        <p className="text-slate-400 text-sm line-clamp-2 mb-4 h-10">{project.desc}</p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span key={tech} className="text-[10px] px-2 py-1 rounded bg-slate-900 text-slate-300 border border-slate-700">
              {tech}
            </span>
          ))}
        </div>

        {/* 3. Action Buttons */}
        <div className="flex items-center gap-3 mt-auto pt-3 border-t border-slate-700/50">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded transition ${project.demoUrl === "#" ? "bg-slate-700 text-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 text-white"}`}
            onClick={(e) => project.demoUrl === "#" && e.preventDefault()} // Cegah klik kalau link masih '#'
          >
            <ExternalLink size={14} /> Live Demo
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={`p-2 rounded transition ${project.repoUrl === "#" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-slate-700 hover:bg-slate-600 text-white"}`}
            onClick={(e) => project.repoUrl === "#" && e.preventDefault()}
            title="View Code"
          >
            <Github size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};
