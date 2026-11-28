import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, site } from '../data/site'
import { scrollToId, setScrollLocked } from '../lib/scroll'
import { ButtonLink } from './Button'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setScrollLocked(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLocked(false)
    }
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // Wait a frame so the scroll lock is released before scrolling.
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${
        solid || open
          ? 'border-b border-bone/10 bg-ink/95 py-3'
          : 'border-b border-transparent bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-[110rem] items-center justify-between px-6 md:px-12">
        <a
          href="#home"
          onClick={go('home')}
          className="display text-[1.55rem] tracking-[0.04em]"
          aria-label={`${site.name}, back to top`}
        >
          C <span className="text-signal">&amp;</span> J
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={go(link.id)}
              className="group relative py-2 text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-bone/80 transition-colors hover:text-bone"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
            <ButtonLink
              href="#contact"
              onClick={go('contact')}
              className="!px-6 !py-3"
            >
              REQUEST AN APPOINTMENT
            </ButtonLink>
          </div>
          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--nav-h,4.25rem)] bottom-0 overflow-y-auto bg-ink px-6 pb-10 pt-8 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={go(link.id)}
              className="display border-b border-bone/10 py-4 text-4xl"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ButtonLink
          href="#contact"
          onClick={go('contact')}
          className="mt-8 w-full"
        >
          REQUEST AN APPOINTMENT
        </ButtonLink>
        <a href={site.phoneHref} className="mt-6 block text-center text-ash">
          {site.phone}
        </a>
      </div>
    </header>
  )
}
