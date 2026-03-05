"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../../components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "../../components/ui/dock";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { useNavigationStore, type Section, type ProjectId } from "@/store/navigationStore";

const navItems: { name: string; id: Section; icon: string }[] = [
  { name: "Home", id: "hero", icon: "/nav/home.svg" },
  { name: "About", id: "about", icon: "/nav/user.svg" },
  { name: "Skills", id: "skills", icon: "/nav/skills.svg" },
  { name: "Journey", id: "journey", icon: "/nav/timeline.svg" },
  { name: "Projects", id: "projects", icon: "/nav/projects.svg" },
  { name: "Contact", id: "contact", icon: "/nav/email.svg" },
];

const projectItems = [
  { id: "first" as ProjectId, name: "Lumora | Toys & Lifestyle", color: "#F59E0B" },
  { id: "second" as ProjectId, name: "Notes & Tones | Guitar Cheatsheet", color: "#EF4444" },
  { id: "third" as ProjectId, name: "GreenPenny | Finance Tracker", color: "#10B981" },
  { id: "fourth" as ProjectId, name: "Treat Earth Well | Article Platform", color: "#8B5CF6" },
];

// Renders the floating menu at a fixed position calculated from the button's bounding rect
function ProjectMenu({
  open,
  anchorRect,
  activeProject,
  activeColor,
  onSelect,
  onMouseEnter,
  onMouseLeave,
}: {
  open: boolean;
  anchorRect: DOMRect | null;
  activeProject: ProjectId;
  activeColor: string;
  onSelect: (id: ProjectId) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  if (typeof document === "undefined") return null;

  if (!anchorRect) return null;

  const isMobile = window.innerWidth < 768;
  const bottomY = window.innerHeight - anchorRect.top + 10;

  // Desktop: centered on button. Mobile: right edge of menu aligns to right edge of button
  const centerX = isMobile
    ? anchorRect.right        // right-anchor on mobile
    : anchorRect.left + anchorRect.width / 2; // center on desktop

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          style={{
            position: "fixed",
            left: centerX,
            bottom: bottomY,
            zIndex: 9999,
            minWidth: 200,
            backgroundColor: "rgba(2, 6, 23, 0.55)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: `1px solid ${activeColor}30`,
            boxShadow: `0 -4px 32px ${activeColor}25, 0 0 16px ${activeColor}15`,
            borderRadius: 12,
            padding: 8,
          }}
          // Desktop: translateX(-50%) centers on button. Mobile: translateX(-100%) right-aligns to button
          initial={{ opacity: 0, y: 8, scale: 0.94, x: isMobile ? "-100%" : "-50%" }}
          animate={{ opacity: 1, y: 0, scale: 1, x: isMobile ? "-100%" : "-50%" }}
          exit={{ opacity: 0, y: 8, scale: 0.94, x: isMobile ? "-100%" : "-50%" }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          transition={{ duration: 0.2, ease: [0.34, 1.2, 0.64, 1] }}
        >
          <div className="flex flex-col gap-1.5">
            {projectItems.map((project, index) => {
              const isActive = project.id === activeProject;
              return (
                <motion.button
                  key={project.id}
                  onClick={() => onSelect(project.id)}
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
                    style={{ width: 7, height: 7, backgroundColor: project.color, display: "inline-block" }}
                    animate={isActive
                      ? { boxShadow: [`0 0 3px ${project.color}`, `0 0 8px ${project.color}`, `0 0 3px ${project.color}`] }
                      : { boxShadow: "none" }
                    }
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Label */}
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", display: "block", maxWidth: 155 }}>
                    {project.name}
                  </span>
                  {/* Active bar */}
                  {isActive && (
                    <motion.span
                      className="ml-auto rounded-full shrink-0"
                      style={{ width: 2, height: 16, backgroundColor: project.color, boxShadow: `0 0 5px ${project.color}` }}
                      layoutId="dialActiveBar"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

const Navbar = () => {
  const activeSection = useNavigationStore((s) => s.activeSection);
  const setActiveSection = useNavigationStore((s) => s.setActiveSection);
  const activeProject = useNavigationStore((s) => s.activeProject);
  const setActiveProject = useNavigationStore((s) => s.setActiveProject);

  const [dialOpen, setDialOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const layersBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeColor = projectItems.find((p) => p.id === activeProject)?.color ?? "#94a3b8";
  const onProjects = activeSection === "projects";

  // close when leaving projects section
  useEffect(() => { if (!onProjects) setDialOpen(false); }, [onProjects]);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setDialOpen(false), 180);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  }, []);

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const openMenu = useCallback(() => {
    if (layersBtnRef.current) {
      setAnchorRect(layersBtnRef.current.getBoundingClientRect());
    }
    setDialOpen(true);
  }, []);

  const handleLayersClick = useCallback(() => {
    if (dialOpen) {
      setDialOpen(false);
    } else {
      openMenu();
    }
  }, [dialOpen, openMenu]);

  const handleLayersMouseEnter = useCallback(() => {
    cancelClose();
    openMenu();
  }, [cancelClose, openMenu]);

  return (
    <>
      <motion.div
        className="fixed bottom-4 left-0 right-0 z-50 flex justify-center"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <TooltipProvider>
          <Dock
            direction="middle"
            className="bg-black/60 backdrop-blur-md border border-gray-700/50 shadow-2xl shadow-black/40 px-2 gap-2"
          >
            {/* ── Nav items ── */}
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <DockIcon key={item.id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => setActiveSection(item.id)}
                        aria-label={item.name}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "icon" }),
                          "relative size-10 rounded-md transition-all duration-300",
                          isActive
                            ? "bg-white/10 text-white"
                            : "text-slate-400 hover:text-white hover:bg-gray-800/50"
                        )}
                      >
                        <img src={item.icon} alt={item.name} width={20} height={20} className="object-contain" />
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-dot"
                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-teal-400"
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          />
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-black/80 backdrop-blur-md border border-gray-700/50 text-slate-200 text-xs font-medium">
                      {item.name}
                    </TooltipContent>
                  </Tooltip>
                </DockIcon>
              );
            })}

            {/* ── Separator + Layers — only on projects section ── */}
            <AnimatePresence>
              {onProjects && (
                <motion.div
                  key="project-switcher"
                  className="flex items-center"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  style={{ overflow: "visible" }}
                >

                  <DockIcon>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          ref={layersBtnRef}
                          onClick={handleLayersClick}
                          onMouseEnter={handleLayersMouseEnter}
                          onMouseLeave={scheduleClose}
                          aria-label="Switch project"
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "icon" }),
                            "relative size-10 rounded-md transition-all duration-300",
                            dialOpen
                              ? "bg-white/10 text-white"
                              : "text-slate-400 hover:text-white hover:bg-gray-800/50"
                          )}
                        >
                          <img
                            src="/nav/stack.svg"
                            alt="Projects"
                            width={20}
                            height={20}
                            className="object-contain transition-all duration-300"
                            style={{ opacity: dialOpen ? 1 : undefined, filter: dialOpen ? `drop-shadow(0 0 4px ${activeColor})` : undefined }}
                          />
                          {dialOpen && (
                            <motion.span
                              layoutId="dial-dot"
                              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                              style={{ backgroundColor: activeColor }}
                              transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            />
                          )}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="bg-black/80 backdrop-blur-md border border-gray-700/50 text-slate-200 text-xs font-medium">
                        Projects
                      </TooltipContent>
                    </Tooltip>
                  </DockIcon>
                </motion.div>
              )}
            </AnimatePresence>
          </Dock>
        </TooltipProvider>
      </motion.div>

      {/* Portal — renders the menu at document.body level, above everything */}
      <ProjectMenu
        open={dialOpen}
        anchorRect={anchorRect}
        activeProject={activeProject}
        activeColor={activeColor}
        onSelect={(id) => { setActiveProject(id); setDialOpen(false); }}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      />
    </>
  );
};

export default Navbar;
