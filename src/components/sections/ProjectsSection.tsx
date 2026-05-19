"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2, FolderGit2, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useNavigationStore, type ProjectId } from "@/store/navigationStore";

const projects = [
  {
    id: "first" as ProjectId,
    name: "Lumora | Toys & Lifestyle",
    type: "E-commerce Platform",
    description:
      "Discover intentional, skill-building toys that feel like lifestyle. Explore Lumora's curated collection of educational, decorative, and miniature toys.",
    tech: [
      { name: "Next.js", icon: "/skills/nextjs.svg" },
      { name: "TypeScript", icon: "/skills/typescript.svg" },
      { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
    ],
    color: "#F59E0B", // Amber 500
    glowColor: "from-amber-500/20 to-orange-500/20",
    image: "/projects/nebula-commerce.png",
    github: "#",
    live: "#",
  },
  {
    id: "second" as ProjectId,
    name: "Notes & Tones | Guitar",
    type: "Learning Platform",
    description:
      "Understand Guitar Learning by yourself with provided Docs that can explain every bit one can play and why should they play it.",
    tech: [
      { name: "React", icon: "/skills/react.svg" },
      { name: "Node.js", icon: "/skills/node.svg" },
      { name: "MongoDB", icon: "/skills/mongodb.svg" },
    ],
    color: "#F97316", // Orange 500
    glowColor: "from-orange-500/20 to-amber-600/20",
    image: "/projects/quantum-dashboard.png",
    github: "#",
    live: "#",
  },
  {
    id: "third" as ProjectId,
    name: "GreenPenny | Tracker",
    type: "Analytics App",
    description:
      "Track expenses, manage bills, and grow your wealth with intelligent insights through centralized monitoring.",
    tech: [
      { name: "React", icon: "/skills/react.svg" },
      { name: "Express", icon: "/skills/express.svg" },
      { name: "Redis", icon: "/skills/redis.svg" },
    ],
    color: "#FCD34D", // Amber 300
    glowColor: "from-amber-300/20 to-yellow-500/20",
    image: "/projects/stellar-chat.png",
    github: "#",
    live: "#",
  },
  {
    id: "fourth" as ProjectId,
    name: "Treat Earth Well",
    type: "Article App",
    description:
      "Here we talk about earth & our relationship, try to concern people with their activity to save our planet, specially with Technical Machines.",
    tech: [
      { name: "Next.js", icon: "/skills/nextjs.svg" },
      { name: "Framer Motion", icon: "/skills/framer.svg" },
      { name: "TypeScript", icon: "/skills/typescript.svg" },
    ],
    color: "#FB923C", // Orange 400
    glowColor: "from-orange-400/20 to-amber-500/20",
    image: "/projects/cosmic-portfolio.png",
    github: "#",
    live: "#",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl mx-auto"
      >
        <Card className="bg-black/40 border-gray-800/50 backdrop-blur-xl transition-all duration-500 relative overflow-hidden rounded-none">
          {/* Ambient Glow */}
          <div
            className={`absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br ${project.glowColor} rounded-full blur-[80px] pointer-events-none opacity-50`}
          />
          <div
            className={`absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr ${project.glowColor} rounded-full blur-[80px] pointer-events-none opacity-50`}
          />

          <CardContent className="p-0 border-[0.5px] border-white/5 m-2 md:m-4 bg-[#020205]/60 z-10 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative">
              {/* Left Side: Visual Hub */}
              <div className="relative p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-gray-800/50 flex flex-col items-center justify-center overflow-hidden min-h-[300px]">
                {/* HUD Elements */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-amber-500/50" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-amber-500/50" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-amber-500/50" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-amber-500/50" />

                <motion.div
                  className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-dashed border-amber-500/20 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="absolute inset-4 rounded-full border border-amber-500/10" />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="relative w-full max-w-[280px] aspect-square bg-[#0a0a0c] border border-gray-800/60 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.8)] z-10 flex items-center justify-center"
                  >
                    {/* Image Hologram Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent h-[200%] animate-scan pointer-events-none z-20" />
                    <img
                      src="images/blackhole.png"
                      alt={project.name}
                      className="object-cover w-full h-full opacity-80 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay pointer-events-none" />
                  </motion.div>
                </div>
              </div>

              {/* Right Side: Data Panel */}
              <div className="p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <motion.div
                    className="flex items-center gap-3 mb-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <FolderGit2 className="text-amber-500 w-5 h-5 sm:w-6 sm:h-6" />
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent uppercase tracking-tight">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                          {project.type}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <Separator className="bg-gray-800/60 mb-6" />

                  <motion.p
                    className="text-slate-300 mb-8 leading-relaxed text-sm font-light tracking-wide"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {project.description}
                  </motion.p>

                  <motion.div
                    className="mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h4 className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mb-4 flex items-center gap-2">
                      <Cpu className="w-3 h-3 text-amber-500/70" /> System
                      Architecture
                    </h4>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {project.tech.map((tech) => (
                        <div
                          key={tech.name}
                          className="flex items-center gap-2 px-3 py-1.5 bg-black/50 border border-gray-800/80 hover:border-amber-500/50 transition-colors"
                        >
                          <img
                            src={tech.icon}
                            alt={tech.name}
                            className="w-3.5 h-3.5 object-contain opacity-70"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button
                    variant="outline"
                    className="flex-1 rounded-none border-gray-700 bg-transparent text-slate-300 hover:text-amber-400 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all duration-300 h-12 uppercase tracking-widest text-xs font-bold"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Code2 className="h-4 w-4 mr-2" />
                    Source
                  </Button>
                  <Button
                    className="flex-1 rounded-none bg-amber-500/10 border border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-black transition-all duration-300 h-12 uppercase tracking-widest text-xs font-bold"
                    onClick={() => window.open(project.live, "_blank")}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Deploy
                  </Button>
                </motion.div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

const ProjectSection = () => {
  const activeProject = useNavigationStore((state) => state.activeProject);
  const currentProject =
    projects.find((p) => p.id === activeProject) || projects[0];

  return (
    <section
      id="projects"
      className="py-20 md:py-32 relative z-10 min-h-screen flex flex-col bg-[#020205] text-white"
    >
      <div className="container mx-auto px-4 md:px-6 relative flex-1 flex flex-col max-w-7xl">
        <div className="w-full flex flex-col items-center mb-12 sm:mb-16">
          <motion.div
            className="flex items-center gap-4 mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-8 sm:w-12 h-[1px] bg-amber-500/50" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-widest uppercase text-amber-500">
              Project Logs
            </h2>
            <div className="w-8 sm:w-12 h-[1px] bg-amber-500/50" />
          </motion.div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <ProjectCard project={currentProject} />
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
