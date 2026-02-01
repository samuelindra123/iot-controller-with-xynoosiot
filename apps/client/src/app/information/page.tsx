import { Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function InformationPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center pt-12 px-4">
      {/* Header with Back Button */}
      <div className="w-full max-w-2xl mb-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors group mb-8"
        >
          <div className="p-2 bg-surface border border-border rounded-lg group-hover:border-primary/50 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-mono uppercase tracking-widest">Kembali</span>
        </Link>
        
        <h1 className="text-3xl font-bold text-center tracking-tight">Pusat Informasi</h1>
      </div>
      
      {/* Search Section */}
      <div className="w-full max-w-2xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-xl text-foreground placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-lg shadow-black/20"
            placeholder="Cari informasi..."
          />
          {/* Subtle glow effect */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
        </div>
      </div>

      {/* Empty List Section */}
      <div className="w-full max-w-2xl mt-12">
        <div className="border border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-4 border border-white/5">
                <Search className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-500 font-mono text-sm">Menunggu data informasi...</p>
        </div>
      </div>
    </div>
  );
}