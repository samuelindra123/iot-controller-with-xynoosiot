"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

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
            xynoos
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
           {[
             { name: "Server", href: "#control-center" },
             { name: "Inti Sistem", href: "#connectivity" },
             { name: "Kontak", href: "#contact" },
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
          href="#contact"
          className="hidden md:flex items-center gap-2 border border-white/20 hover:bg-white text-white hover:text-black px-6 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all"
        >
            <span>Hubungkan</span>
        </Link>
      </div>
    </motion.nav>
  );
}