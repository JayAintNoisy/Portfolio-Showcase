import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { HeroSection } from "@/components/features/HeroSection";
import { AboutSection } from "@/components/features/AboutSection";
import { SkillsSection } from "@/components/features/SkillsSection";
import { ProjectsSection } from "@/components/features/ProjectsSection";
import { BlogSection } from "@/components/features/BlogSection";

export function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection limit={2} />
        <BlogSection limit={3} />
      </main>
      <Footer />
    </div>
  );
}
