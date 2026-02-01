import { 
  ArrowLeft, 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Server, 
  ShieldCheck, 
  Terminal, 
  Trophy, 
  Zap,
  Award,
  Briefcase
} from "lucide-react";
import Link from "next/link";

export default function DeveloperPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section with Pattern */}
      <div className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-primary)_0%,_transparent_30%)] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--color-secondary)_0%,_transparent_30%)] opacity-20" />
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors group mb-12"
          >
            <div className="p-2 bg-surface border border-border rounded-lg group-hover:border-primary/50 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="text-sm font-mono uppercase tracking-widest">Kembali</span>
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-12">
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-surface border border-border mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary font-bold text-xs uppercase tracking-widest">
                  xynoosdev
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                Samuel Indra <span className="text-gray-500">Bastian</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-8">
                Software Engineer · Fullstack Developer · IoT & System Engineer
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-3 bg-surface border border-border rounded-xl flex items-center gap-3">
                  <Code2 className="text-primary w-5 h-5" />
                  <span className="font-mono text-sm">Fullstack Engineering</span>
                </div>
                <div className="px-6 py-3 bg-surface border border-border rounded-xl flex items-center gap-3">
                  <Cpu className="text-secondary w-5 h-5" />
                  <span className="font-mono text-sm">IoT & Hardware</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <section className="py-20 border-t border-white/5 bg-surface/30">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="w-8 h-1 bg-primary rounded-full" />
            Ringkasan Profesional
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                Samuel Indra Bastian adalah fullstack engineer dan system engineer dengan kombinasi kuat antara 
                <span className="text-white font-medium"> software engineering modern</span> dan 
                <span className="text-white font-medium"> rekayasa perangkat keras (IoT & elektronika industri)</span>.
              </p>
              <p>
                Berpengalaman membangun aplikasi web skala enterprise, sistem cloud storage, platform SaaS, serta 
                integrasi real-time IoT berbasis ESP32. Memiliki pendekatan arsitektural yang berorientasi pada 
                pemecahan masalah, merancang sistem yang ringan, scalable, aman, dan maintainable.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[
                "Problem Solver (System Thinker)",
                "Fokus pada Low-Latency & Performa",
                "Arsitektur Bersih & Efisien",
                "Adaptif terhadap Teknologi Baru"
              ].map((item, i) => (
                <div key={i} className="p-4 bg-background border border-border rounded-lg flex items-center gap-4 hover:border-primary/30 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="font-medium text-gray-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold mb-16 flex items-center gap-4">
            <span className="w-8 h-1 bg-secondary rounded-full" />
            Keahlian Teknis
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard 
              icon={<Globe className="w-6 h-6 text-blue-400" />}
              title="Frontend Development"
              skills={["React", "Next.js 16", "Vite", "Tailwind CSS v4", "TypeScript", "ESLint 9"]}
            />
            <SkillCard 
              icon={<Server className="w-6 h-6 text-green-400" />}
              title="Backend Architecture"
              skills={["Node.js", "Express.js", "Laravel (Sanctum)", "Supabase Edge Functions", "RESTful API"]}
            />
            <SkillCard 
              icon={<Cpu className="w-6 h-6 text-yellow-400" />}
              title="IoT & Hardware"
              skills={["ESP32 / ESP8266", "WebSocket Real-time", "Smart Home", "PLC Wiring", "PCB & Soldering"]}
            />
            <SkillCard 
              icon={<Database className="w-6 h-6 text-purple-400" />}
              title="Database & Storage"
              skills={["PostgreSQL (Supabase)", "MongoDB", "SQL Design", "Multi-tenant DB", "Redis"]}
            />
            <SkillCard 
              icon={<ShieldCheck className="w-6 h-6 text-red-400" />}
              title="Auth & Security"
              skills={["Clerk Auth", "OAuth (Google/GitHub)", "JWT", "Middleware Security", "XSS Protection"]}
            />
            <SkillCard 
              icon={<Layers className="w-6 h-6 text-orange-400" />}
              title="DevOps & Tools"
              skills={["pnpm", "Git Workflow", "VS Code", "Env Management", "Cloud Deployments"]}
            />
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-20 bg-surface/30 border-y border-white/5">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold mb-16 flex items-center gap-4">
            <span className="w-8 h-1 bg-primary rounded-full" />
            Proyek Unggulan
          </h2>

          <div className="space-y-12">
            <ProjectItem 
              title="CloudNest"
              subtitle="Fullstack Cloud Storage Platform"
              tags={["React", "Laravel", "Supabase", "Google Drive API"]}
              description="Platform penyimpanan cloud dengan manajemen izin, visualisasi penyimpanan, dan pembaruan file real-time."
            />
            <ProjectItem 
              title="SaaS Auth System"
              subtitle="Enterprise-grade Authentication"
              tags={["Next.js 16", "Tailwind 4", "TypeScript 5"]}
              description="Sistem otentikasi level enterprise dengan manajemen peran (role access) dan keamanan tingkat tinggi."
            />
            <ProjectItem 
              title="Smart Home IoT Platform"
              subtitle="Real-time Control System"
              tags={["ESP32", "WebSocket", "Low Latency"]}
              description="Kontrol relay dan pencahayaan tanpa delay menggunakan protokol WebSocket yang terintegrasi dengan dashboard web."
            />
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}
      <section className="py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="w-8 h-1 bg-secondary rounded-full" />
            Sertifikasi & Prestasi
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface border border-white/5 p-8 rounded-2xl hover:border-primary/30 transition-colors">
              <Award className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-4">Penghargaan Profesional</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  Award Web Development by Google (2024)
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  Engineer Web of The Year (2023)
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  Web Solution Design Inovatif
                </li>
              </ul>
            </div>

            <div className="bg-surface border border-white/5 p-8 rounded-2xl hover:border-secondary/30 transition-colors">
              <Trophy className="w-8 h-8 text-secondary mb-6" />
              <h3 className="text-xl font-bold mb-4">Prestasi Akademik</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                  Juara 1 Lomba Excel (2022)
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                  Juara 4 Olimpiade Fisika
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                  Kandidat LKS Elektronika Industri
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SkillCard({ icon, title, skills }: { icon: React.ReactNode, title: string, skills: string[] }) {
  return (
    <div className="bg-surface p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all hover:translate-y-1 duration-300">
      <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center border border-white/5 mb-6">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span key={i} className="px-3 py-1 bg-white/5 rounded-md text-xs font-mono text-gray-400 border border-white/5">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectItem({ title, subtitle, tags, description }: { title: string, subtitle: string, tags: string[], description: string }) {
  return (
    <div className="group relative pl-8 border-l border-white/10 hover:border-primary transition-colors duration-300">
      <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-surface border border-white/20 group-hover:border-primary group-hover:bg-primary transition-all" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
        <span className="text-sm text-gray-500 font-mono">{subtitle}</span>
      </div>
      
      <p className="text-gray-400 mb-4 max-w-2xl">{description}</p>
      
      <div className="flex flex-wrap gap-3">
        {tags.map((tag, i) => (
          <span key={i} className="text-xs font-bold uppercase tracking-wider text-gray-600 group-hover:text-gray-400 transition-colors">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
