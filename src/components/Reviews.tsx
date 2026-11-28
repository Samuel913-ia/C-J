import { Star } from 'lucide-react'
import { site } from '../data/site'
import { ButtonLink } from './Button'

// Themes drawn from the verified customer feedback highlights supplied for the
// business. These are summaries, not quotations, and are not attributed to anyone.
const themes = [
  'Professional and friendly staff',
  'Honest communication',
  'Efficient oil changes',
  'Clear explanations of services',
] as const

function Stars({ className }: { className: string }) {
  return (
    <span className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={26} className={className} />
      ))}
    </span>
  )
}

export default function Reviews() {
  const fill = (site.rating / 5) * 100

  return (
    <section id="reviews" className="bg-graphite px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[110rem]">
        <h2 className="display max-w-[14ch] text-[clamp(2.75rem,6.2vw,6.25rem)]">
          Trust that speaks for itself.
        </h2>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p
              className="display leading-[0.8] text-[clamp(8rem,26vw,22rem)]"
              aria-label={`${site.rating.toFixed(1)} out of 5`}
            >
              {site.rating.toFixed(1)}
              <span className="ml-3 text-[0.28em] text-ash">/ 5</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Partial fill shows 4.8 of 5 without implying a perfect score */}
              <div className="relative">
                <Stars className="text-bone/20" />
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{ width: `${fill}%` }}
                >
                  <div className="w-max">
                    <Stars className="fill-signal text-signal" />
                  </div>
                </div>
              </div>
              <p className="text-lg">{site.reviewCount} Google Reviews</p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-lg text-bone/75">What customers highlight</p>
            <ul className="mt-5 border-t border-bone/15">
              {themes.map((theme) => (
                <li key={theme} className="border-b border-bone/15 py-4 text-lg">
                  {theme}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={site.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="mt-10"
            >
              READ REVIEWS ON GOOGLE
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
