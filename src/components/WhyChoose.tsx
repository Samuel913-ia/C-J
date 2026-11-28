const reasons = [
  {
    title: 'Professional and friendly',
    text: 'Customers consistently describe the staff as professional and friendly.',
  },
  {
    title: 'Honest communication',
    text: 'You get straight answers about your vehicle, with no pressure.',
  },
  {
    title: 'Reliable automotive care',
    text: 'From mechanical repair to oil changes, the work is done to be depended on.',
  },
  {
    title: 'Clear explanations',
    text: 'We explain what we find and what we recommend in plain language.',
  },
  {
    title: 'Customer-focused',
    text: 'Your time, your questions, and your vehicle come first.',
  },
] as const

export default function WhyChoose() {
  return (
    <section className="bg-ink px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto grid max-w-[110rem] gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="display text-[clamp(2.75rem,6.2vw,6.25rem)]">
              Your vehicle deserves the right hands.
            </h2>
            <span aria-hidden="true" className="mt-10 block h-[5px] w-24 bg-crimson" />
          </div>
        </div>

        <ul className="lg:col-span-6 lg:col-start-7">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className="group border-t border-bone/15 py-8 last:border-b md:py-10"
            >
              <h3 className="display text-4xl transition-transform duration-500 ease-out group-hover:translate-x-3 md:text-6xl">
                {reason.title}
              </h3>
              <p className="mt-3 max-w-[44ch] text-ash transition-colors duration-300 group-hover:text-bone/90">
                {reason.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
