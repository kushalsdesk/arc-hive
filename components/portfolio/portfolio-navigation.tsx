'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { name: 'Capabilities', href: '#capabilities' },
  { name: 'Projects', href: '#approach' },
  { name: 'About', href: '#about' },
  { name: 'Journey', href: '#journey' },
  { name: 'Connect', href: '#connect' },
]

export function PortfolioNavigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const header = headerRef.current
    if (!header) return
    const siblings = Array.from(header.parentElement?.children ?? []).filter((element): element is HTMLElement => element instanceof HTMLElement && element !== header)
    const previousInert = siblings.map(element => element.inert)
    siblings.forEach(element => { element.inert = true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = () => { if (desktop.matches) setOpen(false) }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); return }
      if (event.key !== 'Tab') return
      const focusable = Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(element => element.getClientRects().length > 0)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    desktop.addEventListener('change', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      siblings.forEach((element, index) => { element.inert = previousInert[index] })
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header ref={headerRef} role={open ? 'dialog' : undefined} aria-modal={open ? true : undefined} aria-label={open ? 'Mobile navigation' : undefined} className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-500', open ? 'h-[100dvh] bg-background md:h-auto md:bg-transparent' : scrolled && 'px-4 pt-4')}>
      <nav aria-label="Main navigation" className={cn('relative mx-auto max-w-[1400px] transition-all duration-500', open ? 'flex h-full flex-col overflow-y-auto bg-background md:h-auto' : scrolled && 'max-w-[1200px] rounded-2xl border border-foreground/10 bg-background/90 shadow-lg backdrop-blur-xl')}>
        <div className={cn('flex items-center justify-between px-6 transition-all duration-500 lg:px-8', scrolled ? 'h-14' : 'h-20')}>
          <a href="#top" onClick={() => setOpen(false)} className="font-display text-2xl tracking-tight">kushalswork<span className="text-foreground/50">.space</span></a>
          <div className="hidden items-center gap-10 text-sm text-foreground/70 md:flex">
            {links.map(link => <a key={link.href} href={link.href} className="relative transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">{link.name}</a>)}
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-opacity hover:opacity-80 md:flex">Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button ref={toggleRef} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={open ? 'mobile-navigation' : undefined} aria-label={open ? 'Close menu' : 'Open menu'} className="rounded-full p-2 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:hidden">{open ? <ArrowUp size={24} aria-hidden="true" /> : <ArrowDown size={24} aria-hidden="true" />}</button>
        </div>
        {open && <div id="mobile-navigation" className="flex flex-1 flex-col justify-center gap-3 px-6 pb-8 pt-6 md:hidden">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-display text-4xl transition-colors hover:bg-foreground/10">{link.name}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-foreground px-6 py-4 text-sm text-background">Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" /></a></div>}
      </nav>
    </header>
  )
}
