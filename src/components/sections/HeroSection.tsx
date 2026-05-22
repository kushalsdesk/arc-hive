"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Star, User, Compass, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBackground from "@/components/layout/HeroBackground";
import GlassButton from "@/components/ui/glass-button";
import { useNavigationStore } from "@/store/navigationStore";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [cruiseStep, setCruiseStep] = useState<"dimension" | "choice">(
    "dimension",
  );
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const fullText = "Workspace Explorer & Developer";
  const setActiveSection = useNavigationStore(
    (state) => state.setActiveSection,
  );
  const launchPhase = useNavigationStore((state) => state.launchPhase);
  const setLaunchPhase = useNavigationStore((state) => state.setLaunchPhase);

  const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);
  const missionId = useRef(0);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsDone(true);
      }
    }, 100);
    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    if (launchPhase === "idle") {
      missionId.current++;
      timeoutRefs.current.forEach(clearTimeout);
      timeoutRefs.current = [];
      setCruiseStep("dimension");
      setSelectedSector(null);
    }
  }, [launchPhase]);

  useEffect(() => {
    if (launchPhase === "warp" && !selectedSector) {
      setCruiseStep("dimension");
    } else if (launchPhase === "cruising") {
      const timer = setTimeout(() => {
        setCruiseStep("choice");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [launchPhase, selectedSector]);

  const handleLaunch = () => {
    const currentMission = ++missionId.current;
    setLaunchPhase("prepare");
    const t1 = setTimeout(() => {
      if (missionId.current !== currentMission) return;
      setLaunchPhase("warp");
      const t2 = setTimeout(() => {
        if (missionId.current !== currentMission) return;
        setLaunchPhase("cruising");
      }, 4000);
      timeoutRefs.current.push(t2);
    }, 1500);
    timeoutRefs.current.push(t1);
  };

  const handleSectorSelect = (sectorId: string) => {
    const currentMission = ++missionId.current;
    setSelectedSector(sectorId);
    const t1 = setTimeout(() => {
      if (missionId.current !== currentMission) return;
      setLaunchPhase("warp");
      const t2 = setTimeout(() => {
        if (missionId.current !== currentMission) return;
        setActiveSection(sectorId as any);
        setLaunchPhase("idle");
        const t3 = setTimeout(() => {
          if (missionId.current !== currentMission) return;
          setSelectedSector(null);
          setCruiseStep("dimension");
        }, 500);
        timeoutRefs.current.push(t3);
      }, 3000);
      timeoutRefs.current.push(t2);
    }, 300);
    timeoutRefs.current.push(t1);
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center pt-20 pb-16 bg-[#020205] text-white font-sans"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none transition-transform duration-1000">
        <HeroBackground />
      </div>

      <AnimatePresence>
        {launchPhase === "idle" && (
          <motion.div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative HUD Elements */}
            <div className="absolute top-1/2 left-8 -translate-y-1/2 flex-col gap-12 opacity-20 hidden md:flex pointer-events-none z-0">
              <div className="h-32 w-px bg-linear-to-b from-transparent via-white to-transparent mx-auto"></div>
              <span className="rotate-90 text-[9px] uppercase tracking-[1em] whitespace-nowrap">
                Sector-7G
              </span>
              <div className="h-32 w-px bg-linear-to-b from-transparent via-white to-transparent mx-auto"></div>
            </div>

            {/* Foreground content */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto">
              <motion.div
                className="mb-6 flex items-center justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="h-px w-8 sm:w-12 bg-amber-500/50"></div>
                <span className="text-amber-500 font-mono text-[12px] lg:text-[16px] uppercase tracking-[0.5em]">
                  Welcome to My
                </span>
                <div className="h-px w-8 sm:w-12 bg-amber-500/50"></div>
              </motion.div>

              <motion.h1
                className="text-7xl sm:text-[90px] lg:text-[112px] font-bold leading-[0.85]  tracking-tight mb-4"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                WEB
                <br />
                <motion.span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-amber-200/50 pt-1">
                  SPACE
                </motion.span>
              </motion.h1>

              <motion.h3
                className="mb-8 text-sm font-semibold sm:text-lg md:text-xl  text-amber-100/80 tracking-[0.15em] sm:tracking-widest uppercase flex items-center justify-center min-h-[32px]"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span className="mr-1">{typedText}</span>
                <span
                  className={`inline-block h-4 sm:h-5 w-[1.5px] bg-amber-400/80 ${isDone ? "opacity-0" : "animate-pulse"}`}
                />
              </motion.h3>

              <motion.p
                className="mb-12 text-white/40 max-w-md text-xs sm:text-sm leading-relaxed uppercase tracking-[0.2em] font-medium"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                I build. I break. I rebuild. <br />
                <span className="text-amber-400/60 underline underline-offset-8 decoration-1 mt-2 inline-block">
                  Huge Gravitational pull
                </span>
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4 pointer-events-auto"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <GlassButton
                  onClick={handleLaunch}
                  className="relative overflow-hidden flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 py-4 text-black font-bold uppercase text-[11px] tracking-[0.2em] rounded-none hover:text-black transition-colors border-0 ring-0 h-auto shadow-none group"
                >
                  <motion.div
                    layoutId="rocket-wrapper"
                    className="flex items-center justify-center mr-3 relative"
                  >
                    <Rocket className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </motion.div>
                  <span>Launch Mission</span>
                </GlassButton>

                <Button
                  onClick={() => setActiveSection("journey")}
                  variant="outline"
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold uppercase text-[11px] tracking-[0.2em] rounded-md transition-colors h-auto shadow-none group"
                >
                  <Star className="mr-3 h-3.5 w-3.5 group-hover:rotate-45 transition-transform" />
                  Explore Galaxy
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(launchPhase === "warp" || launchPhase === "cruising") && (
          <motion.div
            key="space-background"
            className="absolute inset-0 z-40 pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              background:
                "radial-gradient(circle at top center, transparent 40%, rgba(20,0,0,0.6) 80%, black 100%)",
              backdropFilter: "blur(4px)",
            }}
          >
            {/* Warp lines (only during warp) */}
            <AnimatePresence>
              {launchPhase === "warp" && (
                <motion.div
                  key="warp-lines"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-[2px] bg-white/40 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `-20%`,
                        height: `${Math.random() * 100 + 50}px`,
                      }}
                      animate={{
                        y: ["0vh", "120vh"],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: Math.random() * 0.5 + 0.3,
                        delay: Math.random() * 2,
                        ease: "linear",
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cruising stars (only during cruising choice phase) */}
            <AnimatePresence>
              {launchPhase === "cruising" &&
                cruiseStep === "choice" &&
                !selectedSector && (
                  <motion.div
                    key="cruising-stars"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 2 } }}
                    exit={{ opacity: 0, transition: { duration: 0.5 } }}
                  >
                    {[...Array(30)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute rounded-full bg-white/60"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `-10%`,
                          width: `${Math.random() * 3 + 1}px`,
                          height: `${Math.random() * 3 + 1}px`,
                        }}
                        animate={{
                          y: ["0vh", "110vh"],
                          opacity: [0, Math.random() * 0.8 + 0.2, 0],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: Math.random() * 10 + 5,
                          delay: Math.random() * 5,
                          ease: "linear",
                        }}
                      />
                    ))}
                    {/* Floating floating distant space objects */}
                    <motion.div
                      className="absolute w-16 h-16 rounded-full bg-indigo-500/10 blur-xl"
                      style={{ left: "20%", top: "-20%" }}
                      animate={{ y: ["0vh", "120vh"], rotate: [0, 360] }}
                      transition={{
                        repeat: Infinity,
                        duration: 40,
                        ease: "linear",
                      }}
                    />
                    <motion.div
                      className="absolute w-32 h-32 rounded-full bg-amber-500/5 blur-2xl"
                      style={{ left: "70%", top: "-40%" }}
                      animate={{ y: ["0vh", "120vh"] }}
                      transition={{
                        repeat: Infinity,
                        duration: 60,
                        ease: "linear",
                      }}
                    />
                  </motion.div>
                )}
            </AnimatePresence>
          </motion.div>
        )}

        {(launchPhase === "prepare" ||
          launchPhase === "warp" ||
          launchPhase === "cruising") && (
          <motion.div
            key="flying-rocket"
            className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center"
          >
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Pilot Chatbox */}
              <AnimatePresence mode="wait">
                {(launchPhase === "prepare" ||
                  launchPhase === "warp" ||
                  launchPhase === "cruising") && (
                  <motion.div
                    key={
                      selectedSector
                        ? "warp-exit"
                        : launchPhase === "prepare" || launchPhase === "warp"
                          ? "prepare-warp"
                          : cruiseStep
                    }
                    className="absolute -top-16 sm:-top-8 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:-right-8 bg-white text-black px-4 py-2 sm:px-5 sm:py-3 rounded-2xl sm:rounded-bl-sm rounded-br-sm sm:rounded-br-2xl text-[10px] sm:text-sm font-bold shadow-2xl z-[60] whitespace-nowrap"
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    transition={{
                      delay:
                        (launchPhase === "prepare" || launchPhase === "warp") &&
                        !selectedSector
                          ? 1
                          : 0,
                      duration: 0.4,
                      type: "spring",
                      bounce: 0.4,
                    }}
                  >
                    {selectedSector
                      ? `Setting for Sector ${
                          selectedSector === "about"
                            ? "ALPHA 9K"
                            : selectedSector === "journey"
                              ? "DELTA 4P"
                              : selectedSector === "projects"
                                ? "OMEGA 10A"
                                : selectedSector.toUpperCase()
                        }...`
                      : launchPhase === "prepare" || launchPhase === "warp"
                        ? "Entering warp mode..."
                        : cruiseStep === "dimension"
                          ? "There, a new dimension..."
                          : "Choose a section for next location:"}
                    {/* Chatbox tail */}
                    <div className="absolute -bottom-2 sm:-bottom-3 border-[6px] sm:border-[8px] border-transparent border-t-white border-r-white left-1/2 sm:left-3 -translate-x-1/2 sm:translate-x-0" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Selection Menu */}
              <AnimatePresence>
                {launchPhase === "cruising" &&
                  cruiseStep === "choice" &&
                  !selectedSector && (
                    <motion.div
                      key="selection-menu-wrapper"
                      className="absolute inset-0 z-[60]"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {[
                        {
                          id: "about",
                          label: "About",
                          icon: User,
                          desc: "Pilot Data",
                          pos: "top-12 -left-4 sm:top-4 sm:-left-48",
                          anim: { scale: 0.5, opacity: 0 },
                          end: { scale: 1, opacity: 1 },
                        },
                        {
                          id: "journey",
                          label: "Journey",
                          icon: Compass,
                          desc: "Flight Log",
                          pos: "top-1/2 -right-4 sm:-right-52",
                          anim: { scale: 0.5, y: "-50%", opacity: 0 },
                          end: { scale: 1, y: "-50%", opacity: 1 },
                        },
                        {
                          id: "projects",
                          label: "Projects",
                          icon: FolderOpen,
                          desc: "Cargo Manifest",
                          pos: "bottom-10 -left-4 sm:bottom-4 sm:-left-48",
                          anim: { scale: 0.5, opacity: 0 },
                          end: { scale: 1, opacity: 1 },
                        },
                      ].map((btn, idx) => (
                        <motion.button
                          key={btn.id}
                          initial={btn.anim}
                          animate={btn.end}
                          exit={btn.anim}
                          transition={{
                            delay: 0.4 + idx * 0.1,
                            type: "spring",
                            bounce: 0.4,
                          }}
                          onClick={() => handleSectorSelect(btn.id)}
                          className={`absolute group flex items-center gap-2 sm:gap-3 p-2 pr-4 sm:pr-6 bg-black/60 backdrop-blur-xl border border-white/10 hover:border-amber-500/50 rounded-xl text-left transition-all overflow-hidden pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)] z-[60] ${btn.pos}`}
                        >
                          <div className="bg-black/50 border border-white/10 p-1.5 sm:p-2 rounded-lg group-hover:border-amber-500/40 group-hover:bg-amber-500/10 transition-colors">
                            <btn.icon className="w-4 h-4 text-white/50 group-hover:text-amber-400 transition-colors" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-white/90 font-bold tracking-widest uppercase text-[10px] sm:text-[11px] group-hover:text-amber-400 transition-colors">
                              {btn.label}
                            </span>
                            <span className="text-white/30 font-mono text-[8px] sm:text-[9px] uppercase tracking-wider group-hover:text-amber-400/60">
                              {btn.desc}
                            </span>
                          </div>

                          {/* Decorative Tech Corners */}
                          <div className="absolute top-0 left-0 w-2 h-[1px] bg-amber-500/50"></div>
                          <div className="absolute top-0 left-0 w-[1px] h-2 bg-amber-500/50"></div>
                          <div className="absolute bottom-0 right-0 w-2 h-[1px] bg-amber-500/50"></div>
                          <div className="absolute bottom-0 right-0 w-[1px] h-2 bg-amber-500/50"></div>

                          {/* Hover scanline */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent -translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
              </AnimatePresence>

              {/* Flying Rocket Container */}
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center transform-gpu"
                animate={
                  launchPhase === "prepare" || launchPhase === "warp"
                    ? { scale: 1.2, filter: "blur(0px)", y: 0 }
                    : { scale: 1, filter: "blur(0px)", y: [0, -10, 0] }
                }
                transition={
                  launchPhase === "prepare" || launchPhase === "warp"
                    ? { duration: 1.5, ease: "easeOut" }
                    : {
                        y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                        scale: { duration: 2 },
                      }
                }
              >
                <motion.div
                  layoutId="rocket-wrapper"
                  className="relative z-10 flex items-center justify-center"
                >
                  <motion.div
                    animate={
                      launchPhase === "prepare" || launchPhase === "warp"
                        ? { x: [-3, 3, -2, 2, -3], y: [-3, 2, 3, -2, 0] }
                        : { x: [-1, 1, -1], y: [-1, 1, -1] }
                    }
                    transition={
                      launchPhase === "prepare" || launchPhase === "warp"
                        ? { repeat: Infinity, duration: 0.1 }
                        : { repeat: Infinity, duration: 2, ease: "easeInOut" }
                    }
                    className="relative flex items-center justify-center"
                  >
                    <Rocket
                      className="w-20 h-20 sm:w-28 sm:h-28 text-white -rotate-45"
                      fill="white"
                    />

                    {/* Rocket flame */}
                    <motion.div
                      className="absolute top-[85%] left-[60%] -translate-x-1/2 rounded-full origin-top"
                      initial={false}
                      animate={
                        launchPhase === "prepare" || launchPhase === "warp"
                          ? {
                              height: [80, 140, 100, 160, 80],
                              opacity: [0.8, 1, 0.9, 1, 0.8],
                              width: "24px",
                              background:
                                "linear-gradient(to top, transparent, #eab308, #fef08a)",
                            }
                          : {
                              height: [40, 50, 45],
                              opacity: [0.5, 0.7, 0.5],
                              width: "12px",
                              background:
                                "linear-gradient(to top, transparent, #3b82f6, #93c5fd)",
                            }
                      }
                      transition={
                        launchPhase === "prepare" || launchPhase === "warp"
                          ? {
                              duration: 0.2,
                              repeat: Infinity,
                              repeatType: "mirror",
                            }
                          : {
                              duration: 1.5,
                              repeat: Infinity,
                              repeatType: "mirror",
                              ease: "easeInOut",
                            }
                      }
                      style={{
                        transform: "translateX(-50%) rotate(0deg)",
                        filter: "blur(8px)",
                      }}
                    />
                    <motion.div
                      className="absolute top-[85%] left-[60%] -translate-x-1/2 rounded-full mix-blend-screen origin-top"
                      initial={false}
                      animate={
                        launchPhase === "prepare" || launchPhase === "warp"
                          ? {
                              height: [100, 160, 100],
                              opacity: [0.4, 0.7, 0.5],
                              width: "48px",
                              background:
                                "linear-gradient(to top, transparent, #ea580c, #fbbf24)",
                            }
                          : {
                              height: [60, 80, 60],
                              opacity: [0.2, 0.4, 0.2],
                              width: "30px",
                              background:
                                "linear-gradient(to top, transparent, #1d4ed8, #60a5fa)",
                            }
                      }
                      transition={
                        launchPhase === "prepare" || launchPhase === "warp"
                          ? {
                              duration: 0.1,
                              repeat: Infinity,
                              repeatType: "mirror",
                            }
                          : {
                              duration: 2,
                              repeat: Infinity,
                              repeatType: "mirror",
                              ease: "easeInOut",
                            }
                      }
                      style={{
                        transform: "translateX(-50%) rotate(0deg)",
                        filter: "blur(24px)",
                      }}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;
