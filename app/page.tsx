import { Navbar } from "@/components/sections/Navbar";
import { GridLines } from "@/components/sections/GridLines";
import { HeroSection } from "@/components/sections/HeroSection";
import { FailureLogSection } from "@/components/sections/FailureLogSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

// Home page orchestrator rendering all sections in the v2 order.
export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <GridLines />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <FailureLogSection />
        <ExperienceSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
