"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Layers } from "lucide-react";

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

export function ProjectDial({ projects, activeProject, setActiveProject }: ProjectDialProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = useIsMobile();

  const activeColor = projects.find((p) => p.id === activeProject)?.color || "#94a3b8";

  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setIsOpen(false), 180);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  // Close on outside tap (mobile)
  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isOpen]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="fixed bottom-4 z-50"
      style={{ left: "calc(50% + 200px)" }}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      {/* Popover — rises above dock on hover/tap */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 flex flex-col gap-1.5 p-2 rounded-xl"
            style={{
              backgroundColor: "rgba(2, 6, 23, 0.88)",
              border: `1px solid ${activeColor}35`,
              boxShadow: `0 -4px 32px ${activeColor}25, 0 0 12px ${activeColor}15`,
              backdropFilter: "blur(16px)",
              minWidth: 175,
            }}
            // Keep open when hovering the popover itself
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.34, 1.2, 0.64, 1] }}
          >
            {projects.map((project, index) => {
              const isActive = project.id === activeProject;
              return (
                <motion.button
                  key={project.id}
                  onClick={() => {
                    setActiveProject(project.id);
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2.5 rounded-lg text-left whitespace-nowrap font-medium cursor-pointer select-none w-full"
                  style={{
                    paddingInline: 12,
                    paddingBlock: 8,
                    fontSize: 12,
                    backgroundColor: isActive ? `${project.color}20` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isActive ? project.color + "60" : "rgba(255,255,255,0.06)"}`,
                    color: isActive ? project.color : "rgba(203,213,225,0.65)",
                    boxShadow: isActive ? `0 0 14px ${project.color}30, inset 0 0 8px ${project.color}10` : "none",
                    fontFamily: "inherit",
                    transition: "background 0.2s, color 0.2s, box-shadow 0.2s, border-color 0.2s",
                  }}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, type: "spring", stiffness: 400, damping: 28 }}
                  whileHover={{
                    backgroundColor: `${project.color}18`,
                    color: project.color,
                    borderColor: `${project.color}50`,
                    boxShadow: `0 0 16px ${project.color}35`,
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  {/* Color dot */}
                  <motion.span
                    className="rounded-full shrink-0"
                    style={{
                      width: 7,
                      height: 7,
                      backgroundColor: project.color,
                      display: "inline-block",
                    }}
                    animate={
                      isActive
                        ? { boxShadow: [`0 0 3px ${project.color}`, `0 0 8px ${project.color}`, `0 0 3px ${project.color}`] }
                        : { boxShadow: "none" }
                    }
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Label */}
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", display: "block", maxWidth: 130 }}>
                    {project.name}
                  </span>

                  {/* Active bar */}
                  {isActive && (
                    <motion.span
                      className="ml-auto rounded-full shrink-0"
                      style={{
                        width: 2,
                        height: 16,
                        backgroundColor: project.color,
                        boxShadow: `0 0 5px ${project.color}`,
                      }}
                      layoutId="dialActiveBar"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dock — identical shell to Navbar */}
      <TooltipProvider>
        <Dock
          direction="middle"
          className="bg-black/60 backdrop-blur-md border border-gray-700/50 shadow-2xl shadow-black/40 px-2 gap-2"
        >
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  // Desktop: toggle on click; Mobile: toggle on click
                  onClick={() => setIsOpen((v) => !v)}
                  onMouseEnter={() => { if (!isMobile) { cancelClose(); setIsOpen(true); } }}
                  onMouseLeave={() => { if (!isMobile) scheduleClose(); }}
                  aria-label="Switch project"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "relative size-10 rounded-md transition-all duration-300",
                    isOpen
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white hover:bg-gray-800/50"
                  )}
                >
                  <Layers
                    size={20}
                    style={{ color: isOpen ? activeColor : undefined }}
                    className="transition-colors duration-300"
                  />

                  {/* Active dot — same style as navbar dot, colored by active project */}
                  {isOpen && (
                    <motion.span
                      layoutId="dial-active-dot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ backgroundColor: activeColor }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                className="bg-black/80 backdrop-blur-md border border-gray-700/50 text-slate-200 text-xs font-medium"
              >
                Projects
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        </Dock>
      </TooltipProvider>
    </motion.div>
  );
}
