import Image from 'next/image'
import type { JourneyItem } from '@/lib/portfolio-data'

export function JourneySection({ journey }: { journey: JourneyItem[] }) {
  if (journey.length === 0) return null

  return (
    <section id="journey" className="overflow-hidden bg-card py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex flex-col gap-16 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col items-start gap-8">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/55">
              <span className="h-px w-12 bg-foreground/30" /> The journey
            </p>
            <h2 className="text-balance font-display text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              Every step
              <br />
              <span className="text-foreground/50">shapes the work.</span>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-foreground/60">
              From foundational computer science and production web apps to independent backend and systems engineering.
            </p>
            <div className="relative h-64 w-full overflow-hidden lg:h-80" aria-hidden="true">
              <Image
                src="/images/steps.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-card/20" />
            </div>
          </div>

          <div className="flex w-full flex-col lg:w-[46%] lg:pt-4">
            <ol className="flex flex-col" aria-label="Journey milestones">
              {journey.map((item, index) => (
                <li key={item.id} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                  <div aria-hidden="true" className="relative flex w-4 shrink-0 justify-center">
                    <span className="relative z-10 mt-1.5 size-3 rounded-full border border-foreground/50 bg-card" />
                    {index < journey.length - 1 && (
                      <span className="absolute bottom-0 top-3 w-px bg-foreground/15" />
                    )}
                  </div>

                  <div className="flex flex-col items-start gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs uppercase tracking-widest text-foreground/55">
                        {item.year}
                      </span>
                      <span className="text-foreground/25" aria-hidden="true">
                        /
                      </span>
                      <span className="font-mono text-xs text-foreground/65">{item.subtitle}</span>
                    </div>

                    <h3 className="font-display text-3xl tracking-tight sm:text-4xl">
                      {item.title}
                    </h3>

                    {item.notes.length > 0 && (
                      <ul className="flex max-w-md flex-col gap-1.5 text-sm leading-relaxed text-foreground/60">
                        {item.notes.map((note) => (
                          <li key={note} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.resources.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.resources.map((resource) => (
                          <span
                            key={resource.name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background/60 px-2.5 py-1 text-xs text-foreground/75"
                          >
                            {resource.icon && (
                              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground/95 p-[2px]">
                                <img
                                  src={resource.icon}
                                  alt=""
                                  className="size-full object-contain"
                                />
                              </span>
                            )}
                            <span>{resource.name}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
