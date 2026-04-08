import LaunchCurtain from "@/components/launch-curtain"
import HeroSection from "@/components/hero-section"
import ExperienceSection from "@/components/experience-section"
import ProjectsSection from "@/components/projects-section"
import ContactSection from "@/components/contact-section"

export default function Page() {
  return (
    <main className="relative bg-background text-foreground">
      <LaunchCurtain />
      <div className="pointer-events-none absolute inset-0">
        <div className="h-full w-full border-x border-border/40" />
      </div>
      <div className="relative z-5 flex flex-col">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </main>
  )
}
