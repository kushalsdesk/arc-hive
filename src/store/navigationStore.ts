import { create } from "zustand";

export type Section =
  | "hero"
  | "about"
  | "journey"
  | "skills"
  | "projects"
  | "contact";
export type ProjectId = "first" | "second" | "third" | "fourth";
export type JourneyExperience = "current" | "startup" | "education";

export interface NavigationState {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  activeProject: ProjectId;
  setActiveProject: (project: ProjectId) => void;
  activeJourneyExperience: JourneyExperience;
  setActiveJourneyExperience: (experience: JourneyExperience) => void;
  launchPhase: "idle" | "prepare" | "warp" | "cruising";
  setLaunchPhase: (phase: "idle" | "prepare" | "warp" | "cruising") => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeSection: "hero",
  setActiveSection: (section: Section) =>
    set({ activeSection: section, launchPhase: "idle" }),
  activeProject: "first",
  setActiveProject: (project: ProjectId) => set({ activeProject: project }),
  activeJourneyExperience: "current",
  setActiveJourneyExperience: (experience: JourneyExperience) =>
    set({ activeJourneyExperience: experience }),
  launchPhase: "idle",
  setLaunchPhase: (phase: "idle" | "prepare" | "warp" | "cruising") =>
    set({ launchPhase: phase }),
}));
