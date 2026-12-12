import Image from 'next/image'
import { ArrowRight, Asterisk } from 'lucide-react'
import type { PortfolioProfile, PortfolioProject, PortfolioSocial } from '@/lib/portfolio-data'
import { ProjectShowcase } from './project-showcase'
import { ProjectArtwork } from './project-artwork'
import { SocialGrid } from './social-grid'
import { TechBadges } from './tech-badges'

export function CapabilitiesSection({ profile }: { profile: PortfolioProfile }) {
  return (
    <section id="capabilities" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-6">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">
              <span className="h-px w-12 bg-foreground/30" /> Capabilities
            </p>
            <h2 className="font-display text-6xl leading-[0.9] tracking-tight md:text-7xl lg:text-[128px]">
              Tools for
              <br />
              <span className="text-foreground/50">building.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/60">
            Backend architectures, APIs, containers, and the everyday tools behind dependable systems.
          </p>
        </div>
        <div className="group flex min-h-[480px] flex-col overflow-hidden border border-foreground/10 bg-background lg:flex-row">
          <div className="relative flex flex-1 flex-col justify-center gap-7 p-8 lg:p-12">
            <div className="relative z-10 flex flex-col items-start gap-7">
              <span className="font-mono text-sm text-foreground/50">01 / THE TOOLKIT</span>
              <h3 className="font-display text-4xl transition-transform duration-500 group-hover:translate-x-2">
                The stack behind the work.
              </h3>
              <p className="max-w-md text-base leading-relaxed text-foreground/60">
                Languages, databases, and Linux-first infrastructure tools I work with to design, containerize, and ship reliable software.
              </p>
              <TechBadges groups={profile.stackGroups} />
            </div>
          </div>
          <div className="relative h-72 w-full shrink-0 lg:h-auto lg:w-[42%]">
            <Image
              src="/images/world.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-contain p-4 lg:p-6"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function ApproachSection({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section id="approach" className="overflow-hidden bg-card">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-16">
          <div className="flex w-full flex-1 flex-col items-start gap-8">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">
              <span className="h-px w-8 bg-foreground/40" /> Selected projects
            </p>
            <h2 className="font-display text-7xl leading-[0.9] tracking-tight md:text-8xl lg:text-9xl">
              Think.
              <br />
              <span className="text-foreground/60">Architect.</span>
              <br />
              <em className="text-foreground/35">Ship.</em>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-foreground/60">
              Backend services, terminal tools, and web builds. Select a card to inspect each project.
            </p>
          </div>
          <ProjectArtwork />
        </div>
        <ProjectShowcase projects={projects} />
      </div>
    </section>
  )
}

export function AboutSection({ profile }: { profile: PortfolioProfile }) {
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-36">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="flex flex-1 flex-col items-start gap-8">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">
            <Asterisk size={16} /> A little about me
          </p>
          <h2 className="text-balance font-display text-6xl leading-[1.02] tracking-tight md:text-7xl">
            Systems thinking, <em>built to last.</em>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-foreground/60">{profile.about}</p>
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs uppercase tracking-wider text-foreground/50">
            <span>Backend architecture</span>
            <span> / </span>
            <span>Low-level systems</span>
            <span> / </span>
            <span>Containerized Linux</span>
          </div>
        </div>
        <div className="relative h-80 w-full lg:h-[500px] lg:w-1/2">
          <Image
            src="/images/whale.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          <span className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-widest text-foreground/65">
            Systems &amp; Execution
          </span>
        </div>
      </div>
    </section>
  )
}

export function ContactSection({
  profile,
  socials,
}: {
  profile: PortfolioProfile
  socials: PortfolioSocial[]
}) {
  return (
    <>
      <section id="connect" className="relative overflow-hidden">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-7 px-6 pt-24 text-center lg:pt-36">
          <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/25" /> Connect <span className="h-px w-10 bg-foreground/25" />
          </p>
          <h2 className="font-display text-6xl leading-[0.9] tracking-tight sm:text-7xl md:text-8xl">
            <span className="sm:whitespace-nowrap">Let&apos;s connect</span>
            <br />
            <span className="text-foreground/50">the dots.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg">
            Open to backend engineering roles, systems discussions, and building solid software together.
          </p>
        </div>
        <div className="relative -mt-4 w-full lg:-mt-16" aria-hidden="true">
          <Image
            src="/images/connection.png"
            alt=""
            width={2264}
            height={1088}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>
        <SocialGrid socials={socials} />
      </section>
      <section id="contact" className="relative overflow-hidden">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-6 py-28 lg:px-12 lg:py-40">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">The next chapter</p>
          <h2 className="text-balance font-display text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-9xl">
            Let&apos;s make
            <br />
            <em>something good.</em>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-foreground/60">{profile.contact}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-flex items-center gap-5 rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Get in touch <ArrowRight size={16} />
          </a>
          <p className="font-mono text-xs text-foreground/50">{profile.email}</p>
        </div>
      </section>
      <div className="relative h-48 overflow-hidden md:h-80" aria-hidden="true">
        <Image src="/images/landscape.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
      </div>
    </>
  )
}
