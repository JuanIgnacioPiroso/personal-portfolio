import { CustomCursor } from "@/components/custom-cursor"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { WorkSection } from "@/components/work-section"
import { EducationSection } from "@/components/education-section"
import { TechSection } from "@/components/tech-section"
import { ProjectsSection } from "@/components/projects-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <WorkSection />
        <EducationSection />
        <ProjectsSection />
        <TechSection />
      </main>
      <Footer />
    </>
  )
}
