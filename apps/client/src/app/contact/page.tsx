import Navbar from "@/components/landing/Navbar";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white pt-32 pb-12 relative overflow-hidden">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none opacity-20" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-16 space-y-6">
              <div className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur text-xs font-mono tracking-widest text-gray-400 mb-4 uppercase">
                  Get In Touch
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                  Hubungi <span className="text-gray-500">Kami.</span>
              </h1>
              <p className="text-gray-400 max-w-xl mx-auto text-lg font-light leading-relaxed">
                  Punya pertanyaan tentang ekosistem Xynoos? Atau ingin berkolaborasi? 
                  Isi form di bawah dan kami akan segera membalas.
              </p>
          </div>
          <ContactForm />
      </div>
    </main>
  );
}
