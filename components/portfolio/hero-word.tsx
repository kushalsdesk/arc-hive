'use client'

import { useEffect, useState } from 'react'

const words = ['real', 'useful', 'possible', 'meaningful']
const colors = ['#eca8d6', '#a78bfa', '#67e8f9', '#fbbf24']

export function HeroWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval> | undefined
    const update = () => {
      if (timer) clearInterval(timer)
      if (preference.matches) setIndex(0)
      else timer = setInterval(() => setIndex((current) => (current + 1) % words.length), 2800)
    }
    update()
    preference.addEventListener('change', update)
    return () => {
      if (timer) clearInterval(timer)
      preference.removeEventListener('change', update)
    }
  }, [])

  return (
    <>
      <span className="sr-only">real.</span>
      <span key={index} aria-hidden="true" className="hero-word italic">
        {`${words[index]}.`.split('').map((letter, position) => (
          <span
            key={position}
            className="hero-word-letter"
            style={{
              animationDelay: `${position * 45}ms`,
              color:
                colors[
                  Math.min(
                    Math.floor((position / Math.max(words[index].length, 1)) * colors.length),
                    colors.length - 1,
                  )
                ],
            }}
          >
            {letter}
          </span>
        ))}
      </span>
    </>
  )
}
