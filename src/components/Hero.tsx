import { Star } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { site } from '../data/site'
import { gsap } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { ButtonLink } from './Button'
import HeroMedia from './HeroMedia'

const headlineLines = ['YOUR TRUSTED', 'PARTNER IN', 'AUTOMOTIVE', 'CARE.']

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(el)

      // The one orchestrated moment: image reveal, then headline, then details.
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(
        q('.hero-frame'),
        { clipPath: 'inset(0% 0% 0% 100%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6 },
      )
        .fromTo(
          q('.hero-reveal'),
          { scale: 1.3 },
          { scale: 1, duration: 2.2, ease: 'power3.out' },
          0,
        )
        .from(
          q('.hero-line'),
          { yPercent: 115, duration: 1.2, stagger: 0.09 },
          0.7,
        )
        .from(q('.hero-accent'), { scaleY: 0, transformOrigin: 'top', duration: 1 }, 0.9)
        .from(
          q('.hero-fade'),
          { opacity: 0, y: 22, duration: 1, stagger: 0.1 },
          1.35,
        )

      // Slow Ken Burns on the photograph itself. The scene stays realistic.
      gsap.to(q('.hero-kb'), {
        scale: 1.12,
        duration: 26,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Scroll-based transformations.
      gsap.to(q('.hero-parallax'), {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(q('.hero-dim'), {
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(q('.hero-content'), {
        yPercent: -8,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: '30% top', end: 'bottom top', scrub: true },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="home"
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Visual layer */}
      <div className="hero-frame absolute inset-0 -z-10">
        <div className="hero-reveal h-full w-full">
          <div className="hero-parallax absolute -top-[7%] inset-x-0 bottom-[-7%] overflow-hidden">
            <HeroMedia />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/60 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="hero-dim absolute inset-0 bg-ink opacity-0" />
      </div>

      {/* Content */}
      <div className="hero-content mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-6 pb-8 pt-28 md:px-12 md:pb-10 md:pt-32">
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="flex gap-5 md:gap-8 lg:col-span-8">
            <span
              aria-hidden="true"
              className="hero-accent mt-[0.6rem] block w-[5px] shrink-0 bg-crimson md:w-[7px]"
            />
            <h1
              className="display text-[clamp(3rem,min(12vw,16vh),11.5rem)]"
              aria-label="Your trusted partner in automotive care."
            >
              {headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
                  <span className="hero-line block">{line}</span>
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-8 lg:col-span-4 lg:mt-0 lg:pb-3">
            <p className="hero-fade max-w-[34ch] text-lg leading-relaxed text-bone/85 md:text-xl">
              Professional automotive service, honest advice, and quality workmanship.
              Keeping you confidently on the road.
            </p>
            <div className="hero-fade mt-7 flex flex-col gap-3 sm:flex-row lg:max-w-[22rem] lg:flex-col">
              <ButtonLink
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('contact')
                }}
              >
                REQUEST AN APPOINTMENT
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline">
                CALL OUR SHOP
              </ButtonLink>
            </div>
            <p className="hero-fade mt-4 text-sm text-ash">{site.phone}</p>
          </div>
        </div>

        {/* Reputation, scroll cue and concept-image note */}
        <div className="hero-fade mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-bone/15 pt-5 text-sm text-ash">
          <div className="flex items-center gap-3 text-base text-bone">
            <Star size={18} className="fill-signal text-signal" aria-hidden="true" />
            <p>
              <span className="font-semibold">{site.rating.toFixed(1)}</span>
              <span
                className="mx-3 inline-block h-4 w-px translate-y-[3px] bg-bone/30"
                aria-hidden="true"
              />
              <span>{site.reviewCount} Google Reviews</span>
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="relative block h-9 w-px overflow-hidden bg-bone/20" aria-hidden="true">
              <span
                className="absolute inset-0 bg-bone"
                style={{ animation: 'scroll-cue 2.6s cubic-bezier(0.65,0,0.35,1) infinite' }}
              />
            </span>
            <span>Scroll</span>
          </div>

          <span className="text-ash/80">Concept visual. Not a photo of the shop.</span>
        </div>
      </div>
    </section>
  )
}
