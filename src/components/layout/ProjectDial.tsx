"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";

interface Project {
  id: string;
  name: string;
  color: string;
}

interface ProjectDialProps {
  projects: Project[];
  activeProject: string;
  setActiveProject: (id: string) => void;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export function ProjectDial({
  projects,
  activeProject,
  setActiveProject,
}: ProjectDialProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = useIsMobile();

  const activeColor =
    projects.find((p) => p.id === activeProject)?.color || "#94a3b8";

  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setIsOpen(false), 180);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  // Outside tap to close on mobile
  useEffect(() => {
    if (!isMobile || !isOpen) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isMobile, isOpen]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-50"
      onMouseEnter={() => { if (!isMobile) { cancelClose(); setIsOpen(true); } }}
      onMouseLeave={() => { if (!isMobile) scheduleClose(); }}
    >
      {/*
        Single morphing surface — handle and panel are mutually exclusive.
        AnimatePresence mode="wait" ensures handle fully exits before
        panel enters (and vice versa), so they never coexist.
        Both share the same border-right:none + rounded-l shape so
        the morph feels like one continuous element expanding/collapsing.
      */}
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ── CLOSED: slim handle tab ── */
          <motion.button
            key="handle"
            onClick={() => isMobile && setIsOpen(true)}
            aria-label="Open project selector"
            className="flex items-center justify-center rounded-l-2xl cursor-pointer relative overflow-hidden"
            style={{
              width: isMobile ? 16 : 22,
              height: isMobile ? 60 : 88,
              backgroundColor: "rgba(2, 6, 23, 0.90)",
              border: `1.5px solid ${activeColor}50`,
              borderRight: "none",
              boxShadow: `-3px 0 20px ${activeColor}30, inset -2px 0 8px ${activeColor}15`,
              backdropFilter: "blur(10px)",
            }}
            initial={{ opacity: 0, scaleY: 0.6 }}
            animate={{
              opacity: 1,
              scaleY: 1,
              // Attention nudge: waits 2s, then bounces left twice, then rests
              // Repeats every 5s so it keeps drawing attention without being annoying
              x: [0, 0, -7, 0, -5, 0, 0, 0, 0, 0],
            }}
            exit={{
              opacity: 0,
              scaleY: 0.6,
              transition: { duration: 0.15, ease: "easeIn" },
            }}
            transition={{
              opacity: { duration: 0.2, ease: "easeOut" },
              scaleY: { duration: 0.2, ease: "easeOut" },
              x: {
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
                times: [0, 0.15, 0.25, 0.38, 0.46, 0.56, 0.65, 0.75, 0.88, 1],
              },
            }}
          >
            {/* Pulsing stripe */}
            <motion.div
              className="rounded-full"
              style={{
                width: 2.5,
                height: isMobile ? 26 : 40,
                backgroundColor: activeColor,
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Ambient glow dot */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 5, height: 5,
                backgroundColor: activeColor,
                filter: "blur(3px)",
              }}
              animate={{ opacity: [0.3, 0.85, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.button>
        ) : (
          /* ── OPEN: expanded panel ── */
          <motion.div
            key="panel"
            className="flex flex-col gap-2 p-3 rounded-l-2xl"
            style={{
              backgroundColor: "rgba(2, 6, 23, 0.82)",
              border: `1px solid ${activeColor}35`,
              borderRight: "none",
              boxShadow: `
                -6px 0 40px ${activeColor}28,
                -2px 0 12px ${activeColor}18,
                inset 1px 0 0 ${activeColor}10
              `,
              backdropFilter: "blur(16px)",
              transformOrigin: "right center",
            }}
            initial={{ opacity: 0, scaleX: 0.3, scaleY: 0.5 }}
            animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
            exit={{
              opacity: 0,
              scaleX: 0.2,
              scaleY: 0.4,
              transition: { duration: 0.18, ease: "easeIn" },
            }}
            transition={{
              duration: 0.28,
              ease: [0.34, 1.3, 0.64, 1],
            }}
          >
            {projects.map((project, index) => {
              const isActive = project.id === activeProject;
              return (
                <motion.button
                  key={project.id}
                  onClick={() => {
                    setActiveProject(project.id);
                    if (isMobile) setIsOpen(false);
                  }}
                  className="flex items-center gap-2.5 rounded-xl text-left whitespace-nowrap font-medium cursor-pointer select-none"
                  style={{
                    paddingInline: isMobile ? 10 : 14,
                    paddingBlock: isMobile ? 7 : 9,
                    fontSize: isMobile ? 11 : 12,
                    backgroundColor: isActive
                      ? `${project.color}20`
                      : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isActive ? project.color + "60" : "rgba(255,255,255,0.06)"}`,
                    color: isActive ? project.color : "rgba(203,213,225,0.65)",
                    boxShadow: isActive
                      ? `0 0 16px ${project.color}35, inset 0 0 8px ${project.color}12`
                      : "none",
                    fontFamily: "inherit",
                    maxWidth: isMobile ? 150 : 190,
                    transition: "background 0.2s, color 0.2s, box-shadow 0.2s, border-color 0.2s",
                  }}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.1 + index * 0.055,
                    type: "spring",
                    stiffness: 420,
                    damping: 28,
                  }}
                  whileHover={{
                    backgroundColor: `${project.color}18`,
                    color: project.color,
                    borderColor: `${project.color}50`,
                    boxShadow: `0 0 18px ${project.color}40`,
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  {/* Color dot */}
                  <motion.span
                    className="rounded-full shrink-0 inline-block"
                    style={{
                      width: isMobile ? 6 : 8,
                      height: isMobile ? 6 : 8,
                      backgroundColor: project.color,
                      display: "inline-block",
                    }}
                    animate={isActive
                      ? { boxShadow: [`0 0 4px ${project.color}`, `0 0 10px ${project.color}`, `0 0 4px ${project.color}`] }
                      : { boxShadow: "none" }
                    }
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Label */}
                  <span style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "block",
                    maxWidth: isMobile ? 118 : 158,
                  }}>
                    {project.name}
                  </span>

                  {/* Active bar — slides between rows via layoutId */}
                  {isActive && (
                    <motion.span
                      className="ml-auto rounded-full shrink-0"
                      style={{
                        width: 2,
                        height: isMobile ? 14 : 18,
                        backgroundColor: project.color,
                        boxShadow: `0 0 6px ${project.color}`,
                      }}
                      layoutId="activeBar"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
