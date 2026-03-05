import { lazy, Suspense } from "react"
import { useNavigationStore } from "@/store/navigationStore"
import SpaceBackground from "./components/layout/SpaceBackground"
import Navbar from "./components/layout/Navbar"

const HeroSection = lazy(() => import("./components/sections/HeroSection"))
const AboutSection = lazy(() => import("./components/sections/AboutSection"))
const JourneySection = lazy(() => import("./components/sections/JourneySection"))
const SkillsSection = lazy(() => import("./components/sections/SkillsSection"))
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"))
const ContactsSection = lazy(() => import("./components/sections/ContactsSection"))

const App = () => {
  const activeSection = useNavigationStore((state) => state.activeSection)

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden">
      <SpaceBackground />

      <Suspense fallback={null}>
        <div className="relative z-10">
          {activeSection === "hero" && <HeroSection />}
          {activeSection === "about" && <AboutSection />}
          {activeSection === "journey" && <JourneySection />}
          {activeSection === "skills" && <SkillsSection />}
          {activeSection === "projects" && <ProjectsSection />}
          {activeSection === "contact" && <ContactsSection />}
        </div>
      </Suspense>

      <Navbar />
    </div>
  )
}

export default App
