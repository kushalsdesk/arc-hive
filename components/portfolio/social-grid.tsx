'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PortfolioSocial } from '@/lib/portfolio-data'

function getSafeSocialUrl(url: string): string | undefined {
  if (!url) return undefined
  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return url
    }
  } catch {
    return undefined
  }
  return undefined
}

export function SocialGrid({ socials }: { socials: PortfolioSocial[] }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  return (
    <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-2 gap-4 px-6 pb-24 md:grid-cols-4 lg:-mt-24 lg:px-12 lg:pb-32">
      {socials.map((item) => {
        const safeUrl = getSafeSocialUrl(item.url)
        const active = hovered === item.slug
        const content = (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: active ? 1 : 0,
                background: `radial-gradient(200px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 70%)`,
              }}
            />
            <span className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-wider text-foreground/45">
              {safeUrl ? 'Profile' : 'Soon'}
            </span>
            <span className="relative flex size-12 items-center justify-center rounded-full bg-foreground p-3">
              <img src={item.icon} alt="" className="size-6 object-contain" />
            </span>
            <span className="relative flex flex-col gap-2">
              <span className="text-base font-medium">{item.name}</span>
              <span className="text-xs text-foreground/55">{item.description}</span>
            </span>
            {safeUrl && (
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="absolute bottom-6 right-6 text-foreground/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </>
        )
        const className = cn(
          'group relative flex min-h-44 flex-col items-start justify-between gap-6 overflow-hidden border bg-background p-6 transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground lg:p-8',
          active ? 'scale-[1.02] border-foreground/60 bg-card' : 'border-foreground/15 hover:border-foreground/30',
        )
        const handlers = {
          onPointerEnter: () => setHovered(item.slug),
          onPointerLeave: () => setHovered(null),
          onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
            const rect = event.currentTarget.getBoundingClientRect()
            setPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top })
          },
        }
        return safeUrl ? (
          <a
            key={item.slug}
            href={safeUrl}
            target={safeUrl.startsWith('mailto:') ? undefined : '_blank'}
            rel={safeUrl.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            className={className}
            {...handlers}
          >
            {content}
          </a>
        ) : (
          <div key={item.slug} className={className} {...handlers}>
            {content}
          </div>
        )
      })}
    </div>
  )
}
