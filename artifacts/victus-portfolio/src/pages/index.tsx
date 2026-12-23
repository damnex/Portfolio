import Particles from "@/components/Particles";
import ScrollDepthSystem from "@/components/ScrollDepthSystem";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Workshops from "@/components/Workshops";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-grid-pattern min-h-screen text-foreground" style={{ backgroundColor: "#050505" }}>
      <ScrollDepthSystem />
      <Particles />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Workshops />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
