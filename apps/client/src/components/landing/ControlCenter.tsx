"use client";

import { motion } from "framer-motion";
import { Server, Shield, Zap, Cpu } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function ControlCenter() {
  const features = [
    {
      title: "MQTT Native",
      desc: "Broker performa tinggi bawaan yang menangani ribuan pesan per detik.",
      icon: Server,
    },
    {
      title: "Latensi Nol",
      desc: "Koneksi WebSocket memastikan sinkronisasi status secara instan.",
      icon: Zap,
    },
    {
      title: "Edge Processing",
      desc: "Logika berjalan di server Anda, tidak bergantung pada koneksi internet luar.",
      icon: Cpu,
    },
    {
      title: "Enkripsi End-to-End",
      desc: "Setiap paket data diamankan dengan protokol TLS standar industri.",
      icon: Shield,
    }
  ];

  return (
    <SectionWrapper id="control-center" className="bg-background border-t border-white/5">
      <div className="grid md:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
        
        {/* Kiri: Header Bagian */}
        <div className="sticky top-32">
           <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-white/50" />
              <span className="text-sm font-mono tracking-widest text-gray-400 uppercase">Arsitektur</span>
           </div>
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Performa <br/>
              <span className="text-gray-500">Kelas Server.</span>
           </h2>
           <p className="text-lg text-gray-400 leading-relaxed max-w-md">
              Dirancang untuk stabilitas. Inti dari Xynoos dibuat untuk menangani aliran data telemetri terus-menerus tanpa hambatan.
           </p>
        </div>

        {/* Kanan: Daftar Fitur */}
        <div className="grid gap-8">
           {features.map((item, idx) => (
             <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex gap-6 p-6 border-b border-white/10 hover:border-white/30 transition-colors"
             >
                <div className="shrink-0 pt-1">
                   <item.icon className="text-white group-hover:text-primary transition-colors" size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                   <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
                </div>
             </motion.div>
           ))}
        </div>

      </div>
    </SectionWrapper>
  );
}
