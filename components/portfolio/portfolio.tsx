import type {
  JourneyItem,
  PortfolioProfile,
  PortfolioProject,
  PortfolioSocial,
} from '@/lib/portfolio-data'
import {
  AboutSection,
  ApproachSection,
  CapabilitiesSection,
  ContactSection,
} from './portfolio-sections'
import { JourneySection } from './journey-section'
import { PortfolioNavigation } from './portfolio-navigation'
import { HeroWord } from './hero-word'

export function Portfolio({
  profile,
  projects,
  journey,
  socials,
}: {
  profile: PortfolioProfile
  projects: PortfolioProject[]
  journey: JourneyItem[]
  socials: PortfolioSocial[]
}) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <PortfolioNavigation />

      <section id="top" className="relative flex min-h-[760px] flex-col justify-center overflow-hidden lg:min-h-screen">
        <div className="absolute inset-0" aria-hidden="true">
          <video autoPlay muted loop playsInline className="h-full w-full object-cover object-center">
            <source
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-background/10" />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '8.33% 12.5%',
            }}
          />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-start gap-8 px-6 pb-32 pt-36 lg:px-12">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/65">
            <span className="h-px w-8 bg-foreground/50" /> {profile.role}
          </p>
          <h1 className="max-w-4xl text-balance font-display text-[clamp(3.5rem,9vw,9rem)] leading-[0.88] tracking-tight">
            Ideas made
            <br />
            <HeroWord />
          </h1>
        </div>
        <div className="absolute bottom-9 left-0 right-0 z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="flex flex-wrap items-start gap-8 sm:gap-14 lg:gap-20">
            {[
              { value: profile.experience, label: 'years experience' },
              { value: profile.clients, label: 'clients' },
              { value: profile.projectCount, label: 'projects' },
            ].map((metric) => (
              <div key={metric.label} className="flex flex-col gap-2">
                <span className="font-display text-3xl text-foreground sm:text-4xl">{metric.value}</span>
                <span className="text-xs text-foreground/65">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CapabilitiesSection profile={profile} />
      <ApproachSection projects={projects} />
      <AboutSection profile={profile} />
      <JourneySection journey={journey} />
      <ContactSection profile={profile} socials={socials} />
      <footer>
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-4 px-6 py-8 text-sm text-foreground/50 sm:flex-row lg:px-12">
          <span className="font-display text-xl text-foreground">kushalswork.space</span>
          <span>
            Engineered with curiosity. © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  )
}
