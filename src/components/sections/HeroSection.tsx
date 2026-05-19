"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Rocket, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBackground from "@/components/layout/HeroBackground";
import GlassButton from "@/components/ui/glass-button";
import { useNavigationStore } from "@/store/navigationStore";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const fullText = "Workspace Explorer & Developer";
  const setActiveSection = useNavigationStore((state) => state.setActiveSection);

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

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center pt-20 pb-16 bg-[#020205] text-white font-sans"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
        <HeroBackground />
      </div>

      {/* Decorative HUD Elements */}
      <div className="absolute top-0 left-0 w-full h-full border-[1px] border-white/5 pointer-events-none m-4 hidden sm:block z-0"></div>
      <div className="absolute top-1/2 left-8 -translate-y-1/2 flex-col gap-12 opacity-20 hidden md:flex pointer-events-none z-0">
        <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
        <span className="rotate-90 text-[9px] uppercase tracking-[1em] whitespace-nowrap">Sector-7G</span>
        <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto">
        <motion.div
          className="mb-6 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="h-[1px] w-8 sm:w-12 bg-amber-500/50"></div>
          <span className="text-amber-500 font-mono text-[12px] lg:text-[16px] uppercase tracking-[0.5em]">Welcome to My</span>
          <div className="h-[1px] w-8 sm:w-12 bg-amber-500/50"></div>
        </motion.div>

        <motion.h1
          className="text-7xl sm:text-[90px] lg:text-[112px] font-bold leading-[0.85]  tracking-tight mb-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          WEB<br />
          <motion.span
            className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-amber-200/50 pt-1"
          >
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
          I build. I break. I rebuild.{" "}<br />
          <span className="text-amber-400/60 underline underline-offset-8 decoration-1 mt-2 inline-block">Huge Gravitational pull</span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4"
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <GlassButton
            onClick={() => setActiveSection("projects")}
            className="w-full sm:w-auto px-8 sm:px-10 py-4 text-black font-bold uppercase text-[11px] tracking-[0.2em] rounded-none  hover:text-black transition-colors border-0 ring-0 h-auto shadow-none"
          >
            <Rocket className="mr-3 h-3.5 w-3.5" />
            Launch Mission
          </GlassButton>

          <Button
            onClick={() => setActiveSection("journey")}
            variant="outline"
            className="w-full sm:w-auto px-8 sm:px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold uppercase text-[11px] tracking-[0.2em] rounded-md transition-colors h-auto shadow-none"
          >
            <Star className="mr-3 h-3.5 w-3.5" />
            Explore Galaxy
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
