import { MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { services } from '../data/services'
import { fullAddress, site } from '../data/site'
import { Button, ButtonLink } from './Button'

type Status = 'idle' | 'submitting' | 'sent' | 'preview' | 'error'

const fieldClass =
  'w-full border-0 border-b border-bone/30 bg-transparent px-0 py-3 text-lg text-bone placeholder:text-ash/70 transition-colors focus:border-signal focus:outline-none focus-visible:outline-none'
const labelClass = 'mb-1 block text-sm font-medium text-ash'

export default function Appointment() {
  const [status, setStatus] = useState<Status>('idle')
  const [summary, setSummary] = useState<Record<string, string>>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setSummary(data)

    if (!site.appointmentEndpoint) {
      // No inbox is connected yet, so we never pretend the request was sent.
      setStatus('preview')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(site.appointmentEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const done = status === 'sent' || status === 'preview'

  return (
    <section id="contact" className="bg-ink px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto grid max-w-[110rem] gap-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="display text-[clamp(2.75rem,6vw,6rem)]">
            Let&rsquo;s get your vehicle back on the road.
          </h2>

          <div className="mt-12 space-y-6 text-lg">
            <a
              href={site.phoneHref}
              className="flex items-center gap-4 transition-colors hover:text-signal"
            >
              <Phone size={20} className="text-signal" aria-hidden="true" />
              {site.phone}
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 transition-colors hover:text-signal"
            >
              <MapPin size={20} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
              <span>{fullAddress}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {done ? (
            <div role="status" className="swap-in border-t border-bone/20 pt-10">
              <h3 className="display text-5xl">
                {status === 'sent' ? 'Request received.' : 'Request ready.'}
              </h3>
              {status === 'sent' ? (
                <p className="mt-4 max-w-[44ch] text-lg text-bone/80">
                  Thank you, {summary.name}. We will contact you at {summary.phone} to
                  confirm your appointment.
                </p>
              ) : (
                <>
                  <p className="mt-4 max-w-[46ch] text-lg text-bone/80">
                    This preview is not connected to the shop&rsquo;s inbox yet, so your
                    request was not sent. To book now, call us.
                  </p>
                  <ButtonLink href={site.phoneHref} className="mt-8">
                    CALL {site.phone}
                  </ButtonLink>
                </>
              )}
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-8 block border-b border-signal pb-1 text-sm font-semibold uppercase tracking-[0.12em] hover:text-signal"
              >
                Edit request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-9 sm:grid-cols-2" noValidate={false}>
              <div className="sm:col-span-2">
                <label htmlFor="name" className={labelClass}>Full name</label>
                <input id="name" name="name" type="text" required autoComplete="name" defaultValue={summary.name} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>Phone number</label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" defaultValue={summary.phone} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="vehicle" className={labelClass}>Vehicle make and model</label>
                <input id="vehicle" name="vehicle" type="text" required placeholder="Honda Accord" defaultValue={summary.vehicle} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="service" className={labelClass}>Service required</label>
                <select id="service" name="service" required defaultValue={summary.service ?? ''} className={`${fieldClass} appearance-none`}>
                  <option value="" disabled className="bg-graphite">Select a service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title} className="bg-graphite">{s.title}</option>
                  ))}
                  <option value="Not sure yet" className="bg-graphite">Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="when" className={labelClass}>Preferred appointment</label>
                <input id="when" name="when" type="datetime-local" required defaultValue={summary.when} className={`${fieldClass} [color-scheme:dark]`} />
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
                  {status === 'submitting' ? 'SENDING' : 'REQUEST AN APPOINTMENT'}
                </Button>
                <p className="mt-4 max-w-[52ch] text-sm text-ash">
                  This is a request, not a confirmed booking. We will contact you to
                  confirm a time.
                </p>
                {status === 'error' && (
                  <p role="alert" className="mt-4 text-signal">
                    We could not send your request. Please try again or call {site.phone}.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
