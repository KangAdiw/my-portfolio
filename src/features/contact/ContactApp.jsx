import React, { useState } from "react";
import { Send, Mail, User, MessageSquare, CheckCircle } from "lucide-react";
import { cn } from "../../lib/utils";

export const ContactApp = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulasi kirim email (2 detik)
    setTimeout(() => {
      setStatus("success");
      // Reset form setelah 3 detik
      setTimeout(() => setStatus("idle"), 3000);
    }, 2000);
  };

  if (status === "success") {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-os-panel text-white p-6 text-center animate-in zoom-in duration-300">
        <CheckCircle size={64} className="text-green-400 mb-4" />
        <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
        <p className="text-slate-400 text-sm">Terima kasih. Saya akan membalas pesan Anda secepatnya.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 px-4 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 transition">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-os-panel flex flex-col">
      {/* Header Email Client */}
      <div className="p-4 border-b border-os-border flex justify-between items-center bg-black/10">
        <div className="flex items-center gap-2 text-slate-300">
          <Mail size={18} />
          <span className="font-medium text-sm">New Message</span>
        </div>
      </div>

      {/* Form Area */}
      <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-4 overflow-y-auto">
        <div className="space-y-1">
          <label className="text-xs text-slate-400 ml-1">To</label>
          <div className="w-full px-3 py-2 bg-black/20 border border-os-border rounded-lg text-sm text-slate-300 flex items-center gap-2 cursor-not-allowed opacity-70">
            <span className="bg-blue-600/30 text-blue-300 px-2 py-0.5 rounded text-xs">Admin</span>
            adimubarok1999@gmail.com
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-400 ml-1">Your Name</label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              required
              placeholder="John Doe"
              className="w-full pl-10 pr-3 py-2 bg-black/20 border border-os-border rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-400 ml-1">Subject</label>
          <div className="relative">
            <MessageSquare size={16} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              required
              placeholder="Project Inquiry..."
              className="w-full pl-10 pr-3 py-2 bg-black/20 border border-os-border rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="space-y-1 flex-1">
          <label className="text-xs text-slate-400 ml-1">Message</label>
          <textarea
            required
            placeholder="Hi, I'd like to talk about..."
            className="w-full h-32 p-3 bg-black/20 border border-os-border rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 resize-none"
          ></textarea>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={status === "sending"}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-semibold transition-all",
              status === "sending" ? "bg-slate-700 text-slate-400 cursor-wait" : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
            )}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
            {!status === "sending" && <Send size={16} />}
          </button>
        </div>
      </form>
    </div>
  );
};
