import Hero from "@/components/landing/Hero";
import ControlCenter from "@/components/landing/ControlCenter";
import Connectivity from "@/components/landing/Connectivity";
import Contact from "@/components/landing/Contact";
import Navbar from "@/components/landing/Navbar";
import Preloader from "@/components/landing/Preloader";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Preloader />
      <Navbar />
      <Hero />
      <ControlCenter />
      <Connectivity />
      <Contact />
    </main>
  );
}