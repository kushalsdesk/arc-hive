'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

const artwork = ['/images/tree.png', '/images/bridge.png']

export function ProjectArtwork() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let interval: ReturnType<typeof setInterval> | undefined
    const update = () => {
      if (interval) clearInterval(interval)
      if (media.matches) setActive(0)
      else interval = setInterval(() => setActive(index => (index + 1) % artwork.length), 6000)
    }
    update()
    media.addEventListener('change', update)
    return () => { if (interval) clearInterval(interval); media.removeEventListener('change', update) }
  }, [])

  return <div aria-hidden="true" className="relative h-80 w-full overflow-hidden lg:h-[540px] lg:flex-1">{artwork.map((src, index) => <Image key={src} src={src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={cn('object-contain transition-opacity duration-1000 motion-reduce:transition-none', active === index ? 'opacity-100' : 'opacity-0')} />)}</div>
}
