import Link from 'next/link'
import { AlertTriangle, Home, ArrowLeft, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-surface)_0%,_#000000_100%)] z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        
        {/* Glitchy 404 Text */}
        <div className="relative mb-8 group">
          <h1 className="text-[150px] md:text-[200px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 select-none">
            404
          </h1>
          <div className="absolute top-0 left-0 w-full h-full text-[150px] md:text-[200px] font-black leading-none tracking-tighter text-primary/30 blur-sm animate-pulse pointer-events-none">
            404
          </div>
        </div>

        {/* Status Box */}
        <div className="flex items-center gap-3 px-4 py-2 border border-red-500/30 bg-red-500/10 rounded-full text-red-400 font-mono text-sm mb-8">
          <AlertTriangle className="w-4 h-4" />
          <span>SYSTEM_ERROR: PAGE_NOT_FOUND</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
          Halaman Tidak Ditemukan
        </h2>
        
        <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
          Sistem kami tidak dapat menemukan rute yang Anda minta. Mungkin halaman telah dipindahkan, dihapus, atau tidak pernah ada.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-all hover:scale-105"
          >
            <Home className="w-5 h-5" />
            <span>Kembali ke Home</span>
          </Link>
          
          <Link 
            href="/contact"
            className="flex items-center justify-center gap-2 px-8 py-4 border border-white/10 bg-white/5 text-white font-medium rounded-lg hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <span>Lapor Masalah</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>

      {/* Decorative Grid Footer */}
      <div 
        className="absolute bottom-0 inset-x-0 h-32 pointer-events-none opacity-20"
        style={{
            backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />
    </div>
  )
}
