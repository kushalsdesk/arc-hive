/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from "framer-motion";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import JourneySection from "./components/sections/JourneySection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactsSection";
import SkillsSection from "./components/sections/SkillsSection";
import Navbar from "./components/layout/Navbar";
import { useNavigationStore } from "./store/navigationStore";

export default function App() {
  const activeSection = useNavigationStore((s) => s.activeSection);

  return (
    <main className="min-h-screen bg-[#020205] text-white">
      <Navbar />

      <AnimatePresence mode="wait">
        {activeSection === "hero" && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <HeroSection />
          </motion.div>
        )}
        {activeSection === "about" && (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <AboutSection />
          </motion.div>
        )}
        {activeSection === "journey" && (
          <motion.div
            key="journey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <JourneySection />
          </motion.div>
        )}
        {activeSection === "skills" && (
          <motion.div
            key="skills"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <SkillsSection />
          </motion.div>
        )}
        {activeSection === "projects" && (
          <motion.div
            key="projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <ProjectsSection />
          </motion.div>
        )}
        {activeSection === "contact" && (
          <motion.div
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <ContactSection />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
