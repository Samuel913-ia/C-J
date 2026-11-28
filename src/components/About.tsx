import { useLayoutEffect, useRef } from 'react'
import { fullAddress } from '../data/site'
import { gsap } from '../lib/gsap'
import { Media } from './Media'

const principles = [
  ['Professional service', 'Careful, skilled work on every vehicle that comes through our doors.'],
  ['Honest communication', 'Straight answers about what your vehicle needs and why.'],
  ['Customer care', 'A friendly team that treats you and your vehicle with respect.'],
  ['Reliable repair', 'Dependable results so you can get back to your day.'],
] as const

export default function About() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el.querySelector('.about-img'),
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      id="about"
      ref={root}
      className="relative bg-ink px-6 py-28 md:px-12 md:py-44"
    >
      <div className="mx-auto grid max-w-[110rem] gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
            <Media
              src="/images/workshop/about.jpg"
              alt="Two men standing in front of the shop sign and open service bays at 1233 Broad St, Newark"
              placeholderLabel="Workshop photo coming soon"
              className="about-img absolute -inset-[8%] h-[116%] w-[116%]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-24 w-[5px] translate-y-full bg-crimson md:h-40"
          />
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-28">
          <h2 className="display text-[clamp(2.75rem,6.2vw,6.25rem)]">
            Built on trust. Driven by quality.
          </h2>
          <div className="mt-10 max-w-[46ch] space-y-5 text-lg text-bone/80">
            <p>
              C & J Auto Repair is a customer-focused repair shop at{' '}
              {fullAddress}. Drivers across Newark and the surrounding communities
              rely on us for mechanical repair, oil changes, and automotive paint work.
            </p>
            <p>
              We keep the conversation simple: what your vehicle needs, why it matters,
              and what happens next. Professional service and honest communication are
              what we aim to deliver on every visit.
            </p>
          </div>

          <dl className="mt-14 border-t border-bone/15">
            {principles.map(([term, detail]) => (
              <div
                key={term}
                className="grid gap-1 border-b border-bone/15 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold text-bone">{term}</dt>
                <dd className="text-ash">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
