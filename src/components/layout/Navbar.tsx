"use client";

import { cn } from "@/lib/utils";
import { buttonVariants } from "../../components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "../../components/ui/dock";
import { motion } from "framer-motion";
import { useNavigationStore, type Section } from "@/store/navigationStore";

const navItems: { name: string; id: Section; icon: string }[] = [
  { name: "Home", id: "hero", icon: "/nav/home.svg" },
  { name: "About", id: "about", icon: "/nav/user.svg" },
  { name: "Skills", id: "skills", icon: "/nav/skills.svg" },
  { name: "Journey", id: "journey", icon: "/nav/timeline.svg" },
  { name: "Projects", id: "projects", icon: "/nav/projects.svg" },
  { name: "Contact", id: "contact", icon: "/nav/email.svg" },
];

const Navbar = () => {
  const activeSection = useNavigationStore((state) => state.activeSection);
  const setActiveSection = useNavigationStore((state) => state.setActiveSection);

  return (
    <motion.div
      className="fixed bottom-4 left-0 right-0 z-50 flex justify-center"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <TooltipProvider>
        <Dock
          direction="middle"
          className="
            bg-black/60 backdrop-blur-md
            border border-gray-700/50
            shadow-2xl shadow-black/40
            px-2 gap-2 
          "
        >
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
                      <img
                        src={item.icon}
                        alt={item.name}
                        width={20}
                        height={20}
                        className="object-contain"
                      />


                      {/* Active dot indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-teal-400"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  </TooltipTrigger>

                  <TooltipContent
                    side="top"
                    className="
                      bg-black/80 backdrop-blur-md
                      border border-gray-700/50
                      text-slate-200 text-xs font-medium
                    "
                  >
                    {item.name}
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            );
          })}
        </Dock>
      </TooltipProvider>
    </motion.div>
  );
};

export default Navbar;
