"use client";

import { motion } from "framer-motion";

export default function Logo({ className = "w-8 h-8", autoSpin = false }: { className?: string, autoSpin?: boolean }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        animate={autoSpin ? { rotate: 360 } : {}}
        transition={autoSpin ? { duration: 20, ease: "linear", repeat: Infinity } : {}}
      >
        {/* Minimalist Solid White Logo - No gradients */}
        <motion.g
           initial={{ rotate: -90, scale: 0.8, opacity: 0 }}
           animate={{ rotate: 0, scale: 1, opacity: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="origin-center"
        >
            {/* 6 Petals - Pure White Strokes */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <g key={i} transform={`rotate(${deg} 50 50)`}>
                    <path
                        d="M50 20 C 55 20, 65 25, 68 35 C 71 45, 65 55, 58 52 C 55 50, 52 45, 50 42"
                        stroke="white"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                    />
                </g>
            ))}
            
            {/* Central Core */}
            <circle cx="50" cy="50" r="6" fill="white" />
        </motion.g>
      </motion.svg>
    </div>
  );
}
