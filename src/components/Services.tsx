import { services } from '../data/services'
import { scrollToId } from '../lib/scroll'
import { Media } from './Media'

export default function Services() {
  return (
    <section id="services" className="bg-graphite px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.75rem,6.2vw,6.25rem)] lg:col-span-8">
            Expert care for your vehicle.
          </h2>
          <p className="max-w-[38ch] text-lg text-bone/75 lg:col-span-4 lg:col-start-9 lg:self-end">
            Reliable service from a team that explains the work and treats your
            vehicle like it matters.
          </p>
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-20 md:mt-28 md:grid-cols-3">
          {services.map((service, i) => (
            <li
              key={service.id}
              // Staggered vertical offset gives the row an asymmetric rhythm.
              style={{ ['--i' as string]: i % 3 }}
              className="group md:mt-[calc(var(--i)*4.5rem)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Media
                  src={service.image}
                  alt={service.imageAlt}
                  placeholderLabel={`${service.title} photo coming soon`}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[5px] origin-left scale-x-[0.18] bg-crimson transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
              </div>

              <div className="mt-7 flex items-baseline gap-4">
                <span className="display text-2xl text-signal" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="display text-4xl md:text-5xl">{service.title}</h3>
              </div>
              <p className="mt-4 max-w-[36ch] text-bone/75">{service.description}</p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('contact')
                }}
                className="mt-6 inline-block border-b border-signal pb-1 text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:text-signal"
              >
                Request this service
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
