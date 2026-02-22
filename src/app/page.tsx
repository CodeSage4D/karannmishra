import HeroSection from "@/components/HeroSection";
import TechMonorail from "@/components/TechMonorail";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ResumeSection from "@/components/ResumeSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import IdeasLabSection from "@/components/IdeasLabSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechMonorail />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ResumeSection />
      <IdeasLabSection />
      <ContactSection />
    </>
  );
}
