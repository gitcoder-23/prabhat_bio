import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/sections/Navbar";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SkillsSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  );
}
