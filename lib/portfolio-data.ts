import profileData from '@/data/profile.json'
import projectsData from '@/data/projects.json'
import socialsData from '@/data/socials.json'
import journeyData from '@/data/journey.json'

export type PortfolioProfile = {
  name: string
  shortName: string
  role: string
  email: string
  intro: string
  about: string
  contact: string
  experience: string
  clients: string
  projectCount: string
  stackGroups: string[][]
}

export type ProjectTech = {
  name: string
  icon: string
}

export type PortfolioProject = {
  id: string
  name: string
  type: string
  description?: string
  tech: ProjectTech[]
  color: string
  glowColor: string
  image: string
  github: string
  live: string
  mention?: boolean
}

export type PortfolioSocial = {
  name: string
  slug: string
  icon: string
  url: string
  description: string
}

export type JourneyResource = {
  name: string
  icon: string | null
}

export type JourneyItem = {
  id: string
  year: string
  title: string
  subtitle: string
  glowColor: number[]
  planetColor: string
  resources: JourneyResource[]
  notes: string[]
}

export const portfolioProfile: PortfolioProfile = profileData
export const portfolioProjects: PortfolioProject[] = projectsData
export const portfolioSocials: PortfolioSocial[] = socialsData
export const portfolioJourney: JourneyItem[] = journeyData
