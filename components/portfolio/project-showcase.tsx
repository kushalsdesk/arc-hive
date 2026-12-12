'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, Code2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PortfolioProject } from '@/lib/portfolio-data'

function isValidUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== '' && url.trim() !== '#')
}

function chunkIntoRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

function ProjectPreview({ project, sizes }: { project: PortfolioProject; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        fill
        sizes={sizes}
        className="object-cover"
      />
    )
  }

  return (
    <div className="flex flex-col items-center gap-3 px-6 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/45">
        {project.type}
      </span>
      <span className="font-display text-3xl text-foreground/85 xl:text-4xl">
        {project.name}
      </span>
      <div className="mt-1 flex flex-wrap justify-center gap-2">
        {project.tech.map((item) => (
          <span
            key={item.name}
            className="flex size-8 items-center justify-center rounded-full border border-foreground/15 bg-foreground/95 p-1.5"
            title={item.name}
          >
            <img src={item.icon} alt={item.name} className="size-full object-contain" />
          </span>
        ))}
      </div>
    </div>
  )
}

function ProjectTechList({ tech }: { tech: PortfolioProject['tech'] }) {
  if (tech.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <span
          key={item.name}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1.5 text-xs text-foreground/75"
        >
          {item.icon ? (
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground/95 p-[2px]">
              <img src={item.icon} alt="" className="size-full object-contain" />
            </span>
          ) : (
            <Code2 size={12} aria-hidden="true" />
          )}
          <span>{item.name}</span>
        </span>
      ))}
    </div>
  )
}

function ProjectLinks({ live, github }: { live?: string; github?: string }) {
  const hasLive = isValidUrl(live)
  const hasGithub = isValidUrl(github)
  if (!hasLive && !hasGithub) return null

  return (
    <div className="mt-1 flex flex-wrap items-center gap-5">
      {hasLive && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4"
        >
          View project <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {hasGithub && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-foreground/75 underline underline-offset-4 hover:text-foreground"
        >
          Source <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

export function ProjectShowcase({ projects }: { projects: PortfolioProject[] }) {
  const showcaseProjects = projects.filter((project) => !project.mention)
  const mentionProjects = projects.filter((project) => project.mention)
  const rows = chunkIntoRows(showcaseProjects, 3)

  const [activeId, setActiveId] = useState<string | null>(null)
  const [isDesktopHover, setIsDesktopHover] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (hover: hover)')
    const sync = () => {
      setIsDesktopHover(media.matches)
      setActiveId(null)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  if (showcaseProjects.length === 0) return null

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        {rows.map((row, rowIndex) => {
          const rowHasActive = row.some((project) => project.id === activeId)

          return (
            <div
              key={rowIndex}
              onMouseLeave={() => {
                if (isDesktopHover && rowHasActive) setActiveId(null)
              }}
              className="flex flex-col gap-4 lg:flex-row lg:items-stretch"
            >
              {row.map((project) => {
                const globalIndex = showcaseProjects.findIndex((p) => p.id === project.id)
                const isActive = project.id === activeId
                const isSingleInactiveRow = !rowHasActive && row.length < 3

                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => {
                      if (isDesktopHover) setActiveId(project.id)
                    }}
                    onFocusCapture={() => {
                      if (isDesktopHover) setActiveId(project.id)
                    }}
                    onBlurCapture={(event) => {
                      if (
                        isDesktopHover &&
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setActiveId((current) => (current === project.id ? null : current))
                      }
                    }}
                    className={cn(
                      'group relative flex min-w-0 flex-col overflow-hidden border bg-background transition-[flex-grow,flex-basis,max-width,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:h-[370px]',
                      isActive
                        ? 'border-foreground/60 lg:flex-[3.5_1_0%] lg:max-w-full'
                        : rowHasActive
                          ? 'border-foreground/20 hover:border-foreground/50 lg:flex-[0.85_1_0%] lg:max-w-full'
                          : isSingleInactiveRow
                            ? 'border-foreground/20 hover:border-foreground/50 lg:flex-1 lg:max-w-[calc((100%-2rem)/3)]'
                            : 'border-foreground/20 hover:border-foreground/50 lg:flex-1 lg:max-w-full',
                    )}
                  >
                    {/* Mobile / Tablet (< lg): stays stacked and expands vertically on tap */}
                    <div className="flex flex-col lg:hidden">
                      <button
                        type="button"
                        aria-expanded={isActive}
                        onClick={() => setActiveId(isActive ? null : project.id)}
                        className="flex w-full flex-col gap-5 p-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
                      >
                        <div className="flex w-full items-center gap-4">
                          <span
                            className={cn(
                              'font-display text-4xl transition-colors duration-300',
                              isActive ? 'text-[#eca8d6]' : 'text-foreground/25',
                            )}
                          >
                            {String(globalIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="h-px flex-1 bg-foreground/15" />
                          <ChevronDown
                            size={16}
                            aria-hidden="true"
                            className={cn(
                              'shrink-0 text-foreground/45 transition-transform duration-300',
                              isActive && 'rotate-180 text-[#eca8d6]',
                            )}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h3 className="font-display text-3xl leading-tight">{project.name}</h3>
                          <span className="text-sm text-foreground/50">{project.type}</span>
                        </div>
                        {!isActive && project.description && (
                          <p className="text-sm leading-relaxed text-foreground/60">
                            {project.description}
                          </p>
                        )}
                      </button>

                      <div
                        className={cn(
                          'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                          isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="flex flex-col border-t border-foreground/10">
                            <div className="relative flex h-52 w-full items-center justify-center border-b border-foreground/10 bg-card">
                              <ProjectPreview project={project} sizes="100vw" />
                            </div>
                            <div className="flex flex-col gap-4 p-7">
                              <div className="flex items-center justify-between gap-4">
                                <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                                  Selected project {String(globalIndex + 1).padStart(2, '0')}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => setActiveId(null)}
                                  aria-label={`Collapse ${project.name}`}
                                  className="flex size-7 items-center justify-center rounded-full border border-foreground/15 text-foreground/60"
                                >
                                  <X size={13} aria-hidden="true" />
                                </button>
                              </div>
                              {project.description && (
                                <p className="text-sm leading-relaxed text-foreground/65">
                                  {project.description}
                                </p>
                              )}
                              <ProjectTechList tech={project.tech} />
                              <ProjectLinks live={project.live} github={project.github} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Desktop (>= lg): fixed height, pure horizontal cross-fade + width expansion */}
                    <div className="relative hidden h-full w-full overflow-hidden lg:block">
                      {/* Selector layer */}
                      <button
                        type="button"
                        onClick={() => setActiveId(project.id)}
                        tabIndex={isActive ? -1 : 0}
                        aria-hidden={isActive}
                        className={cn(
                          'absolute inset-0 flex h-full w-full flex-col justify-between p-8 text-left transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground',
                          isActive ? 'pointer-events-none opacity-0' : 'opacity-100 delay-100',
                        )}
                      >
                        <div className="flex w-full items-center gap-3">
                          <span className="font-display text-4xl text-foreground/25 transition-colors group-hover:text-foreground/60">
                            {String(globalIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="h-px flex-1 bg-foreground/15" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <h3 className="font-display text-3xl leading-tight xl:text-4xl">
                            {project.name}
                          </h3>
                          <span className="text-sm text-foreground/50">{project.type}</span>
                        </div>
                        <p
                          className={cn(
                            'line-clamp-3 text-sm leading-relaxed text-foreground/60 transition-opacity duration-200',
                            rowHasActive ? 'opacity-0' : 'opacity-100',
                          )}
                        >
                          {project.description}
                        </p>
                      </button>

                      {/* Expanded 2-column detail layer (pre-sized width prevents reflow jump) */}
                      <div
                        aria-hidden={!isActive}
                        className={cn(
                          'flex h-full min-w-[660px] flex-row transition-opacity duration-300 ease-out xl:min-w-[740px]',
                          isActive
                            ? 'pointer-events-auto opacity-100 delay-100'
                            : 'pointer-events-none opacity-0',
                        )}
                      >
                        <div className="relative flex w-[44%] shrink-0 items-center justify-center border-r border-foreground/10 bg-card">
                          <ProjectPreview project={project} sizes="32vw" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-center gap-3.5 p-7 xl:p-9">
                          <div className="flex w-full items-center gap-4">
                            <span className="font-display text-4xl text-[#eca8d6]">
                              {String(globalIndex + 1).padStart(2, '0')}
                            </span>
                            <span className="h-px flex-1 bg-[#eca8d6]/50" />
                          </div>
                          <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                            Selected project {String(globalIndex + 1).padStart(2, '0')} · {project.type}
                          </p>
                          <h3 className="font-display text-3xl leading-tight xl:text-4xl">
                            {project.name}
                          </h3>
                          {project.description && (
                            <p className="line-clamp-3 max-w-md text-sm leading-relaxed text-foreground/65">
                              {project.description}
                            </p>
                          )}
                          <ProjectTechList tech={project.tech} />
                          <ProjectLinks live={project.live} github={project.github} />
                        </div>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-1 origin-left bg-[#eca8d6] transition-transform duration-500',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </article>
                )
              })}
            </div>
          )
        })}
      </div>

      {mentionProjects.length > 0 && (
        <div className="border border-foreground/10 bg-background p-6 lg:p-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-foreground/50">
            Hosted frontend mentions
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {mentionProjects.map((item) => {
              const url = isValidUrl(item.live)
                ? item.live
                : isValidUrl(item.github)
                  ? item.github
                  : undefined
              const body = (
                <div className="flex items-center justify-between gap-4 border border-foreground/15 px-4 py-3 transition-colors hover:border-foreground/45">
                  <div className="min-w-0">
                    <p className="truncate font-display text-xl text-foreground">{item.name}</p>
                    <p className="truncate font-mono text-[11px] uppercase tracking-wider text-foreground/50">
                      {item.type}
                    </p>
                  </div>
                  {url && (
                    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-foreground/60" />
                  )}
                </div>
              )
              return url ? (
                <a key={item.id} href={url} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <div key={item.id}>{body}</div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
