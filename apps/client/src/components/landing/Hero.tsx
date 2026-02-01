"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col justify-center bg-background overflow-hidden">
      
      {/* 1. Subtle Grid - Hanya di atas */}
      <div 
        className="absolute top-0 inset-x-0 h-[600px] pointer-events-none opacity-40"
        style={{
            backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)'
        }}
      />

      <SectionWrapper className="pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          
          {/* Kiri: Tipografi Bersih (Gaya Industrial) */}
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
               <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-white/50" />
                  <span className="text-sm font-mono tracking-widest text-gray-400 uppercase">Unit Kontrol Sistem</span>
               </div>
               
               <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  Xynoos <span className="text-gray-500">IoT</span><br />
                  Center.
               </h1>
               
               <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed font-light">
                  Pusat kendali ekosistem ESP32 & ESP8266. 
                  Minimalis, cepat, dan terpusat di jaringan lokal Anda.
               </p>

               <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition-colors flex items-center gap-2">
                     Buka Konsol <ArrowRight size={18} />
                  </button>
                  <button className="px-8 py-3 border border-white/20 text-white font-medium rounded hover:bg-white/5 transition-colors flex items-center gap-2">
                     <Terminal size={18} />
                     Dokumentasi
                  </button>
               </div>
            </motion.div>
          </div>

          {/* Kanan: Pajangan Visual (Tanpa Background Tambahan) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
             <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                {/* Visual Melayang Murni */}
                <motion.div
                    animate={{ y: [-15, 15, -15] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10"
                >
                    <Image 
                        src="/gambar.png" 
                        alt="Hardware Xynoos" 
                        width={600} 
                        height={600}
                        className="object-contain"
                        priority
                    />
                </motion.div>

                {/* Bayangan di Lantai (Opsional, tapi membuat kesan melayang lebih nyata) */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/40 blur-xl rounded-[100%]" />
             </div>
          </motion.div>

        </div>
      </SectionWrapper>
    </div>
  );
}
