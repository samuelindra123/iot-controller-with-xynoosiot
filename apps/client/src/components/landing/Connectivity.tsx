"use client";

import { motion } from "framer-motion";
import { Share2, Wifi, Layers } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function Connectivity() {
  return (
    <SectionWrapper id="connectivity" className="bg-background border-t border-white/5 relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                <div>
                     <div className="flex items-center gap-3 mb-6">
                        <div className="h-px w-8 bg-white/50" />
                        <span className="text-sm font-mono tracking-widest text-gray-400 uppercase">Inti Sistem</span>
                     </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        Hub Konektivitas <br/>
                        <span className="text-gray-500">Universal.</span>
                    </h2>
                </div>
                <p className="text-gray-400 max-w-md text-lg leading-relaxed text-right md:text-left">
                    Dukungan native untuk seluruh ekosistem ESP. <br/>
                    Hubungkan, nyalakan, dan kendalikan.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10 overflow-hidden rounded-lg">
                {[
                    { title: "Hardware Agnostic", icon: Wifi, desc: "Mendukung varian ESP32, S2, C3, dan ESP8266 secara native." },
                    { title: "Sinkronisasi Instan", icon: Share2, desc: "Latensi milidetik melalui protokol WebSocket." },
                    { title: "Multi-Protokol", icon: Layers, desc: "Mendukung MQTT, HTTP, dan REST API secara langsung." },
                ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-background p-10 hover:bg-white/[0.02] transition-colors group"
                    >
                        <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded mb-6 group-hover:bg-white group-hover:text-black transition-all">
                            <item.icon size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

        </div>
    </SectionWrapper>
  );
}