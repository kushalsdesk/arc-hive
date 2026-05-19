"use client";

import { motion } from "framer-motion";
import {
  useNavigationStore,
  type JourneyExperience,
} from "@/store/navigationStore";
import { Button } from "@/components/ui/button";
import { Globe } from "@/components/layout/Globe";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Calendar } from "lucide-react";

const journeyData = [
  {
    id: "current" as JourneyExperience,
    year: "2024 - Present",
    title: "Backend & Systems",
    subtitle: "Independent",
    glowColor: [0.96, 0.62, 0.04] as [number, number, number], // Amber 500
    planetColor: "#F59E0B",
    resources: [
      { name: "Go", icon: "/skills/golang.svg" },
      { name: "Linux", icon: "/skills/linux.svg" },
      { name: "NestJS", icon: "/skills/nest.svg" },
      { name: "Podman", icon: "/skills/podman.svg" },
      { name: "Docker", icon: "/skills/docker.svg" },
      { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
      { name: "Redis", icon: "/skills/redis.svg" },
    ],
    notes: [
      "Designed and built backend systems using Golang and TypeScript",
      "Implemented REST APIs with monolithic and microservice architectures",
      "Maintained Git-based workflows with branching, pull requests, and merges",
      "Worked in Linux-based environments with Docker and SSH",
    ],
  },
  {
    id: "startup" as JourneyExperience,
    year: "2021 - 2024",
    title: "Software Engineer",
    subtitle: "Leads4Needs",
    glowColor: [0.98, 0.45, 0.09] as [number, number, number], // Orange 500
    planetColor: "#F97316",
    resources: [
      { name: "Next.js", icon: "/skills/react.svg" },
      { name: "TypeScript", icon: "/skills/typescript.svg" },
      { name: "Node.js", icon: "/skills/node.svg" },
      { name: "Express", icon: "/skills/express.svg" },
      { name: "MongoDB", icon: "/skills/mongodb.svg" },
      { name: "Git", icon: "/skills/git.svg" },
    ],
    notes: [
      "Built web application using Next.js (pages router) and Redux",
      "Implemented client-side data flows using production APIs",
      "Worked on authentication flows, dashboards, and business listings",
      "Wrote JavaScript and TSX for real product features",
    ],
  },
  {
    id: "education" as JourneyExperience,
    year: "2017 - 2020",
    title: "BCA Scholar",
    subtitle: "MAKAUT",
    glowColor: [0.99, 0.9, 0.54] as [number, number, number], // Amber 200
    planetColor: "#FDE68A",
    resources: [
      { name: "Algol", icon: null },
      { name: "MySQL", icon: "/skills/mysql.svg" },
      { name: "Networks", icon: null },
    ],
    notes: [
      "Built foundational programming skills",
      "Explored web technologies and databases",
      "Developed problem-solving mindset and systemic logic design",
    ],
  },
];

function InteractiveBackground({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden mix-blend-screen">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 60%)`,
          opacity: 0.15,
        }}
      />
    </div>
  );
}

function ExperienceView({ experience }: { experience: any }) {
  return (
    <motion.div
      className="w-full relative z-10 py-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <InteractiveBackground color={experience.planetColor} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Globe Display - Top on mobile, Left on large screens */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative order-1">
          <motion.div
            className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Orbital Rings */}
            <div
              className="absolute inset-[15%] rounded-full border border-dashed opacity-30 transition-colors duration-500"
              style={{
                borderColor: experience.planetColor,
                animation: "spin 60s linear infinite",
              }}
            />
            <div
              className="absolute inset-[5%] rounded-full border border-solid opacity-10 transition-colors duration-500"
              style={{
                borderColor: experience.planetColor,
                animation: "spin 120s linear infinite reverse",
              }}
            />

            <Globe color={experience.glowColor} className="z-10" />
          </motion.div>
        </div>

        {/* Details - Bottom on mobile, Right on large screens */}
        <div className="lg:col-span-7 flex flex-col space-y-6 order-2 z-10 w-full relative">
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-black/30 border-gray-800/50 backdrop-blur-md rounded-none relative overflow-hidden group">
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-500"
                style={{
                  backgroundColor: experience.planetColor,
                  boxShadow: `0 0 15px ${experience.planetColor}`,
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, ${experience.planetColor}08, transparent)`,
                }}
              />

              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-4 items-start justify-between mb-2">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight">
                    {experience.title}
                  </h3>
                  <div
                    className="px-3 py-1 bg-gray-900 border text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500"
                    style={{
                      color: experience.planetColor,
                      borderColor: `${experience.planetColor}40`,
                    }}
                  >
                    {experience.year}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <Briefcase className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400 text-sm sm:text-base tracking-wide">
                    {experience.subtitle}
                  </span>
                </div>

                <Separator className="bg-gray-800/60 mb-6" />

                {/* Resources */}
                <div className="mb-8">
                  <h4 className="text-xs text-slate-500 uppercase tracking-[0.2em] font-medium mb-4 flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full transition-colors duration-500"
                      style={{ backgroundColor: experience.planetColor }}
                    />
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.resources.map((resource: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 px-3 py-2 border border-gray-800 bg-black/50 hover:bg-white/5 transition-colors"
                      >
                        {resource.icon ? (
                          <img
                            src={resource.icon}
                            alt={resource.name}
                            className="w-4 h-4 object-contain opacity-80"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <div
                            className="w-2 h-2 rounded-full transition-colors duration-500"
                            style={{ backgroundColor: experience.planetColor }}
                          />
                        )}
                        <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-300">
                          {resource.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Operational Notes */}
                <div>
                  <h4 className="text-xs text-slate-500 uppercase tracking-[0.2em] font-medium mb-4 flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full transition-colors duration-500"
                      style={{ backgroundColor: experience.planetColor }}
                    />
                    Mission Logs
                  </h4>
                  <ul className="space-y-3">
                    {experience.notes.map((note: string, idx: number) => (
                      <li
                        key={idx}
                        className="text-sm tracking-wide text-slate-300 flex items-start gap-3"
                      >
                        <span
                          className="mt-1 transition-colors duration-500"
                          style={{ color: experience.planetColor }}
                        >
                          ▹
                        </span>
                        <span className="flex-1 font-light leading-relaxed">
                          {note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

const JourneySection = () => {
  const activeJourneyExperience = useNavigationStore(
    (state) => state.activeJourneyExperience,
  );
  const setActiveJourneyExperience = useNavigationStore(
    (state) => state.setActiveJourneyExperience,
  );

  const activeExperience =
    journeyData.find((exp) => exp.id === activeJourneyExperience) ||
    journeyData[0];

  return (
    <section
      id="journey"
      className="py-20 md:py-32 relative z-10 min-h-screen flex flex-col bg-[#020205] text-white overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative flex-1 flex flex-col max-w-7xl">
        {/* Section Header */}
        <div className="w-full flex flex-col items-center mb-12 sm:mb-20">
          <motion.div
            className="flex items-center gap-4 mb-8 w-full max-w-3xl"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Separator className="flex-1 bg-gray-800" />
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-widest text-center"
              style={{
                color: activeExperience.planetColor,
                textShadow: `0 0 20px ${activeExperience.planetColor}40`,
              }}
            >
              Expeditions
            </h2>
            <Separator className="flex-1 bg-gray-800" />
          </motion.div>

          {/* Timeline Navigation */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 sm:gap-4 relative z-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {journeyData.map((journey) => {
              const isActive = activeJourneyExperience === journey.id;
              return (
                <Button
                  key={journey.id}
                  onClick={() => setActiveJourneyExperience(journey.id)}
                  variant="outline"
                  className={`
                    relative px-5 sm:px-8 py-4 sm:py-6 rounded-none font-bold text-[10px] sm:text-xs tracking-[0.2em] transition-all duration-300 uppercase
                    ${
                      isActive
                        ? "bg-black border-2"
                        : "border-gray-800 bg-black/40 hover:bg-gray-900 hover:border-gray-600"
                    }
                  `}
                  style={{
                    color: isActive ? journey.planetColor : "#94A3B8",
                    borderColor: isActive ? journey.planetColor : undefined,
                    boxShadow: isActive
                      ? `0 0 20px ${journey.planetColor}25`
                      : undefined,
                  }}
                >
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2 hidden sm:block opacity-70" />
                  {journey.year}
                </Button>
              );
            })}
          </motion.div>
        </div>

        {/* Content View */}
        <div className="flex-1 flex items-center relative z-10 w-full">
          <ExperienceView experience={activeExperience} />
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
