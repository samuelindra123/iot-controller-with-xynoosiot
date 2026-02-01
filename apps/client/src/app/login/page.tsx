"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, Loader2, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulasi loading login
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] opacity-40 mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] opacity-40 mix-blend-screen animate-pulse delay-1000" />
      </div>

      <div className="absolute top-8 left-8 z-20">
        <Link 
          href="/" 
          className="group flex items-center gap-3 text-sm font-mono text-gray-500 hover:text-white transition-colors"
        >
          <div className="p-2 rounded-lg bg-surface border border-border group-hover:border-primary/50 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="tracking-widest uppercase">Kembali</span>
        </Link>
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-surface/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative">
            
            {/* Top Highlight Line */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="p-8 md:p-12">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-6 shadow-lg shadow-black/20">
                        <Lock className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight mb-2">Akses Terbatas</h1>
                    <p className="text-gray-400 text-sm">Masuk ke panel kontrol pribadi xynoos.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Email Input */}
                    <div className="relative group">
                        <div className={cn(
                            "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-300",
                            focusedField === "email" ? "text-primary" : "text-gray-500"
                        )}>
                            <Mail className="w-5 h-5" />
                        </div>
                        <input
                            type="email"
                            placeholder="Email Administrator"
                            className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm placeholder:text-gray-600 focus:outline-none focus:border-primary/50 focus:bg-black/40 transition-all"
                            onFocus={() => setFocusedField("email")}
                            onBlur={() => setFocusedField(null)}
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative group">
                        <div className={cn(
                            "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-300",
                            focusedField === "password" ? "text-secondary" : "text-gray-500"
                        )}>
                            <KeyRound className="w-5 h-5" />
                        </div>
                        <input
                            type="password"
                            placeholder="Kata Sandi Keamanan"
                            className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm placeholder:text-gray-600 focus:outline-none focus:border-secondary/50 focus:bg-black/40 transition-all"
                            onFocus={() => setFocusedField("password")}
                            onBlur={() => setFocusedField(null)}
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full relative group overflow-hidden rounded-xl bg-white text-black font-bold py-4 text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative flex items-center justify-center gap-2">
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Memverifikasi...
                                </>
                            ) : (
                                "Buka Gerbang"
                            )}
                        </span>
                    </button>
                </form>
            </div>
            
            {/* Footer Status */}
            <div className="bg-black/40 p-4 text-center border-t border-white/5">
                <p className="text-[10px] text-gray-600 font-mono uppercase tracking-wider">
                    Xynoos IoT Security Protocol v2.0
                </p>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
