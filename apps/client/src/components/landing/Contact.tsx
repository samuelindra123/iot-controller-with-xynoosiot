"use client";

import { motion } from "framer-motion";
import { Mail, Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import SectionWrapper from "./SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="bg-background border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
                Siap Berkolaborasi?
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto font-light">
                Butuh dashboard IoT kustom atau infrastruktur MQTT yang tangguh? 
                Mari bangun sistem yang skalabel bersama.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link 
                   href="/contact"
                   className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-bold hover:bg-gray-200 transition-colors rounded-sm min-w-[200px]"
                >
                    <Mail size={18} />
                    <span>Hubungi Saya</span>
                </Link>

                <Link 
                   href="https://github.com/xynoos"
                   target="_blank"
                   className="flex items-center justify-center gap-3 px-8 py-4 border border-white/20 text-white font-medium hover:bg-white/5 transition-colors rounded-sm min-w-[200px]"
                >
                    <Github size={18} />
                    <span>GitHub</span>
                    <ArrowRight size={16} />
                </Link>
            </div>
        </motion.div>

        <div className="mt-32 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600 border-t border-white/5 pt-8">
            <div>XYNOOS IOT SYSTEM © {new Date().getFullYear()}</div>
            <div className="flex gap-6 mt-4 md:mt-0 uppercase tracking-widest">
                <span className="hover:text-white cursor-pointer transition-colors">Privasi</span>
                <span className="hover:text-white cursor-pointer transition-colors">Ketentuan</span>
                <span className="hover:text-white cursor-pointer transition-colors">Status</span>
            </div>
        </div>

      </div>
    </SectionWrapper>
  );
}