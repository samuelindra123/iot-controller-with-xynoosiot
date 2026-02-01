"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, User, Mail, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [status, setStatus] = useState("Biasa");
  const [focused, setFocused] = useState<string | null>(null);

  const statusOptions = ["Siswa", "Guru", "Pekerja", "Biasa"];

  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 pointer-events-none" />
        
        <form className="relative z-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
                {/* Name Input */}
                <div className="relative group">
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Nama Lengkap</label>
                    <div className={cn(
                        "flex items-center gap-3 p-4 rounded-lg bg-black/20 border transition-all duration-300",
                        focused === "name" ? "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.1)]" : "border-white/10 group-hover:border-white/20"
                    )}>
                        <User className="text-gray-500 w-5 h-5" />
                        <input 
                            type="text" 
                            placeholder="Masukkan nama anda"
                            className="bg-transparent w-full text-white placeholder:text-gray-600 focus:outline-none text-sm font-light"
                            onFocus={() => setFocused("name")}
                            onBlur={() => setFocused(null)}
                        />
                    </div>
                </div>

                {/* Email Input */}
                <div className="relative group">
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Email Address</label>
                    <div className={cn(
                        "flex items-center gap-3 p-4 rounded-lg bg-black/20 border transition-all duration-300",
                        focused === "email" ? "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.1)]" : "border-white/10 group-hover:border-white/20"
                    )}>
                        <Mail className="text-gray-500 w-5 h-5" />
                        <input 
                            type="email" 
                            placeholder="email@example.com"
                            className="bg-transparent w-full text-white placeholder:text-gray-600 focus:outline-none text-sm font-light"
                            onFocus={() => setFocused("email")}
                            onBlur={() => setFocused(null)}
                        />
                    </div>
                </div>

                {/* Status Selection */}
                <div className="relative">
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Status</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {statusOptions.map((opt) => (
                            <button
                                type="button" 
                                key={opt}
                                onClick={() => setStatus(opt)}
                                className={cn(
                                    "cursor-pointer p-3 rounded-lg border text-center transition-all duration-300 text-sm",
                                    status === opt 
                                        ? "bg-white text-black border-white font-bold shadow-lg scale-[1.02]" 
                                        : "bg-black/20 border-white/10 text-gray-400 hover:border-white/30 hover:bg-white/5"
                                )}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message Input */}
                <div className="relative group">
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Pesan</label>
                    <div className={cn(
                        "flex items-start gap-3 p-4 rounded-lg bg-black/20 border transition-all duration-300",
                        focused === "message" ? "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.1)]" : "border-white/10 group-hover:border-white/20"
                    )}>
                        <MessageSquare className="text-gray-500 w-5 h-5 mt-1" />
                        <textarea 
                            rows={4}
                            placeholder="Apa yang ingin anda sampaikan?"
                            className="bg-transparent w-full text-white placeholder:text-gray-600 focus:outline-none text-sm font-light resize-none"
                            onFocus={() => setFocused("message")}
                            onBlur={() => setFocused(null)}
                        />
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-white text-black font-bold text-sm tracking-widest uppercase rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan</span>
            </motion.button>
        </form>
    </div>
  );
}
