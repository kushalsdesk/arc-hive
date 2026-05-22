"use client";

import { useState, useRef, useEffect } from "react";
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
import {
  useNavigationStore,
  type Section,
  type ProjectId,
} from "@/store/navigationStore";
import { X } from "lucide-react";

const navItems: { name: string; id: Section; icon: string }[] = [
  { name: "Home", id: "hero", icon: "/nav/home.svg" },
  { name: "About", id: "about", icon: "/nav/user.svg" },
  { name: "Skills", id: "skills", icon: "/nav/skills.svg" },
  { name: "Journey", id: "journey", icon: "/nav/timeline.svg" },
  { name: "Projects", id: "projects", icon: "/nav/projects.svg" },
  { name: "Contact", id: "contact", icon: "/nav/email.svg" },
];

const projectItems = [
  {
    id: "first" as ProjectId,
    name: "Lumora | Toys & Lifestyle",
    color: "#F59E0B",
  },
  {
    id: "second" as ProjectId,
    name: "Notes & Tones | Guitar Cheatsheet",
    color: "#EF4444",
  },
  {
    id: "third" as ProjectId,
    name: "GreenPenny | Finance Tracker",
    color: "#10B981",
  },
  {
    id: "fourth" as ProjectId,
    name: "Treat Earth Well | Article Platform",
    color: "#8B5CF6",
  },
];

// Renders the floating menu at a fixed position calculated from the button's bounding rect
function ProjectMenu({
  open,
  anchorRect,
  activeProject,
  onSelect,
  onClose,
}: {
  open: boolean;
  anchorRect: DOMRect | null;
  activeProject: ProjectId;
  activeColor: string;
  onSelect: (id: ProjectId) => void;
  onClose: () => void;
}) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      // Allow clicking the anchor to toggle
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !(
          anchorRect &&
          e.clientX >= anchorRect.left &&
          e.clientX <= anchorRect.right &&
          e.clientY >= anchorRect.top &&
          e.clientY <= anchorRect.bottom
        )
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, anchorRect, onClose]);

  if (typeof document === "undefined") return null;

  if (!anchorRect) return null;

  const isMobile = window.innerWidth < 768;
  const bottomY = window.innerHeight - anchorRect.top + 10;

  // Desktop: centered on button. Mobile: right edge of menu aligns to right edge of button
  const centerX = isMobile
    ? anchorRect.right // right-anchor on mobile
    : anchorRect.left + anchorRect.width / 2; // center on desktop

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={menuRef}
          style={{
            position: "fixed",
            left: centerX,
            bottom: bottomY,
            zIndex: 9999,
            minWidth: 220,
            backgroundColor: "rgba(2, 2, 5, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: `1px solid rgba(255,255,255,0.1)`,
            borderRadius: 2,
            padding: 12,
          }}
          // Desktop: translateX(-50%) centers on button. Mobile: translateX(-100%) right-aligns to button
          initial={{ opacity: 0, y: 8, x: isMobile ? "-100%" : "-50%" }}
          animate={{ opacity: 1, y: 0, x: isMobile ? "-100%" : "-50%" }}
          exit={{ opacity: 0, y: 8, x: isMobile ? "-100%" : "-50%" }}
          transition={{ duration: 0.2, ease: [0.34, 1.2, 0.64, 1] }}
        >
          <div className="flex flex-col gap-2">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/40 mb-1 px-2">
              Select Mission
            </span>
            {projectItems.map((project) => {
              const isActive = project.id === activeProject;
              return (
                <button
                  key={project.id}
                  onClick={() => onSelect(project.id)}
                  className="group flex items-center gap-3 rounded-sm text-left whitespace-nowrap font-medium cursor-pointer select-none w-full relative"
                  style={{
                    paddingInline: 12,
                    paddingBlock: 10,
                    fontSize: 10,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    backgroundColor: isActive
                      ? `rgba(255,255,255,0.05)`
                      : "transparent",
                    border: `1px solid ${isActive ? "rgba(255,255,255,0.1)" : "transparent"}`,
                    color: isActive ? project.color : "rgba(255,255,255,0.5)",
                    fontFamily: "inherit",
                    transition: "all 0.2s",
                  }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-white/10" />
                  {/* Color dot */}
                  <span
                    className="w-1.5 h-1.5 z-10"
                    style={{
                      backgroundColor: project.color,
                      display: "inline-block",
                      opacity: isActive ? 1 : 0.5,
                    }}
                  />
                  {/* Label */}
                  <span
                    className="z-10 group-hover:text-white transition-colors"
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "block",
                      maxWidth: 155,
                      color: isActive ? project.color : "inherit",
                    }}
                  >
                    {project.name.split(" | ")[0]}
                  </span>
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute right-0 top-0 bottom-0 w-[2px]"
                      style={{ backgroundColor: project.color }}
                      layoutId="menuActiveBar"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const Navbar = () => {
  const activeSection = useNavigationStore((s) => s.activeSection);
  const setActiveSection = useNavigationStore((s) => s.setActiveSection);
  const activeProject = useNavigationStore((s) => s.activeProject);
  const setActiveProject = useNavigationStore((s) => s.setActiveProject);

  const [dialOpen, setDialOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const activeColor =
    projectItems.find((p) => p.id === activeProject)?.color ?? "#94a3b8";
  const onProjects = activeSection === "projects";

  const launchPhase = useNavigationStore((s) => s.launchPhase);
  const setLaunchPhase = useNavigationStore((s) => s.setLaunchPhase);

  // close when leaving projects section
  useEffect(() => {
    if (!onProjects) {
      const t = setTimeout(() => setDialOpen(false), 0);
      return () => clearTimeout(t);
    }
  }, [onProjects]);

  return (
    <>
      <motion.div
        className="fixed bottom-4 left-0 right-0 z-50 flex justify-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", bounce: 0 }}
      >
        <TooltipProvider>
          <motion.div
            layout
            className="flex items-center overflow-hidden bg-black/80 backdrop-blur-md border border-white/10 rounded-sm"
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {launchPhase !== "idle" ? (
                <motion.div
                  key="abort"
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Dock
                    direction="middle"
                    className="bg-transparent border-none shadow-none px-2 gap-2 rounded-sm m-0 h-auto "
                  >
                    <DockIcon key="abort">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => {
                              setLaunchPhase("idle");
                              setActiveSection("hero");
                            }}
                            aria-label="Abort Mission"
                            className={cn(
                              buttonVariants({
                                variant: "ghost",
                                size: "icon",
                              }),
                              "relative size-12 rounded-sm transition-all duration-300 text-amber-500/80 hover:text-amber-500 hover:bg-amber-500/10",
                            )}
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="bg-black border border-white/10 text-white/70 text-[10px] uppercase font-bold tracking-widest rounded-sm"
                        >
                          Abort Mission
                        </TooltipContent>
                      </Tooltip>
                    </DockIcon>
                  </Dock>
                </motion.div>
              ) : (
                <motion.div
                  key="nav"
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Dock
                    direction="middle"
                    className="bg-transparent border-none shadow-none px-2 gap-2 rounded-sm m-0 h-auto"
                  >
                    {navItems.map((item) => {
                      const isActive = activeSection === item.id;

                      const handleClick = (
                        e: React.MouseEvent<HTMLButtonElement>,
                      ) => {
                        if (item.id === "projects") {
                          if (isActive) {
                            if (dialOpen) {
                              setDialOpen(false);
                            } else {
                              setAnchorRect(
                                e.currentTarget.getBoundingClientRect(),
                              );
                              setDialOpen(true);
                            }
                          } else {
                            setActiveSection(item.id);
                          }
                        } else {
                          setActiveSection(item.id);
                          setDialOpen(false);
                        }
                      };

                      return (
                        <DockIcon key={item.id}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                onClick={handleClick}
                                aria-label={item.name}
                                className={cn(
                                  buttonVariants({
                                    variant: "ghost",
                                    size: "icon",
                                  }),
                                  "relative size-12 rounded-sm transition-all duration-300",
                                  isActive
                                    ? "bg-white/10 text-white"
                                    : "text-white/40 hover:text-white hover:bg-white/5",
                                )}
                              >
                                <img
                                  src={item.icon}
                                  alt={item.name}
                                  width={20}
                                  height={20}
                                  className="object-contain"
                                  style={{ opacity: isActive ? 1 : 0.6 }}
                                />
                                {item.id === "projects" &&
                                  isActive &&
                                  !dialOpen && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-8 h-20 pointer-events-none">
                                      {[0, 1, 2, 3, 4].map((i) => (
                                        <motion.div
                                          key={i}
                                          className="absolute inset-x-0 bottom-0 flex justify-center text-amber-500"
                                          style={{
                                            zIndex: 10 - i,
                                            filter:
                                              i === 0
                                                ? "drop-shadow(0 0 6px rgba(245, 158, 11, 0.9))"
                                                : "none",
                                          }}
                                          initial={{
                                            opacity: 0,
                                            y: 0,
                                            scale: i === 0 ? 1.4 : 1 - i * 0.15,
                                          }}
                                          animate={{
                                            opacity: [
                                              0,
                                              i === 0 ? 1 : 0.6 - i * 0.1,
                                              0,
                                            ],
                                            y: -60,
                                          }}
                                          transition={{
                                            repeat: Infinity,
                                            duration: 1.5,
                                            delay: i * 0.12,
                                            ease: "easeOut",
                                          }}
                                        >
                                          <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={i === 0 ? "3" : "2"}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          >
                                            <path d="m18 15-6-6-6 6" />
                                          </svg>
                                        </motion.div>
                                      ))}
                                    </div>
                                  )}
                                {isActive && (
                                  <motion.span
                                    layoutId="nav-active-dot"
                                    className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-4 h-[2px]"
                                    style={{
                                      backgroundColor:
                                        item.id === "projects"
                                          ? activeColor
                                          : "#F59E0B",
                                    }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 400,
                                      damping: 30,
                                    }}
                                  />
                                )}
                              </button>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-black border border-white/10 text-white/70 text-[10px] uppercase font-bold tracking-widest rounded-sm"
                            >
                              {item.id === "projects" && isActive
                                ? "Switch Missions"
                                : item.name}
                            </TooltipContent>
                          </Tooltip>
                        </DockIcon>
                      );
                    })}
                  </Dock>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </TooltipProvider>
      </motion.div>

      {/* Portal — renders the menu at document.body level, above everything */}
      <ProjectMenu
        open={dialOpen}
        anchorRect={anchorRect}
        activeProject={activeProject}
        activeColor={activeColor}
        onSelect={(id) => {
          setActiveProject(id);
          setDialOpen(false);
        }}
        onClose={() => setDialOpen(false)}
      />
    </>
  );
};

export default Navbar;
