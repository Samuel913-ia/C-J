import { fullAddress, navLinks, site } from '../data/site'
import { scrollToId } from '../lib/scroll'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink px-6 py-16 md:px-12">
      <div className="mx-auto grid max-w-[110rem] gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-4xl">
            C <span className="text-signal">&amp;</span> J
          </p>
          <p className="mt-3 text-ash">Auto repair in Newark, New Jersey.</p>
        </div>

        <address className="not-italic md:col-span-3 md:col-start-7">
          <p className="text-bone">{site.name}</p>
          <p className="mt-2 text-ash">{fullAddress}</p>
          <a href={site.phoneHref} className="mt-2 block text-ash transition-colors hover:text-signal">
            {site.phone}
          </a>
        </address>

        <nav aria-label="Footer" className="md:col-span-2 md:col-start-11">
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(l.id)
                  }}
                  className="text-ash transition-colors hover:text-bone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mx-auto mt-14 max-w-[110rem] border-t border-bone/10 pt-6 text-sm text-ash/80">
        &copy; {year} {site.name}. All rights reserved.
      </p>
    </footer>
  )
}
