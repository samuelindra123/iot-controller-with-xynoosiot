"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import { LogIn } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Logo className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" autoSpin={true} />
          <span className="font-bold text-lg tracking-widest text-white uppercase group-hover:text-gray-300 transition-colors">
            xynoos iot
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
           {[
             { name: "Informasi", href: "/information" },
             { name: "Pengembang", href: "/developer" },
             { name: "Contact", href: "/contact" },
           ].map((item) => (
             <Link 
               key={item.name}
               href={item.href} 
               className="text-xs font-mono font-medium text-gray-500 hover:text-white uppercase tracking-wider transition-colors"
             >
               {item.name}
             </Link>
           ))}
        </div>

        <Link 
          href="/login"
          className="hidden md:flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all relative group overflow-hidden bg-white/5 hover:bg-white/10 border border-white/10"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            <span className="relative z-10 text-white group-hover:text-primary transition-colors">Login</span>
            <LogIn className="w-4 h-4 text-white group-hover:text-primary transition-colors relative z-10" />
        </Link>
      </div>
    </motion.nav>
  );
}