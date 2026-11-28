import { useMemo, useState } from 'react'
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryRatio,
} from '../data/gallery'
import Lightbox from './Lightbox'
import { Media } from './Media'

const ratioClass: Record<GalleryRatio, string> = {
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[3/4.4]',
  square: 'aspect-square',
  landscape: 'aspect-[3/2]',
}

export default function Gallery() {
  const [active, setActive] = useState<'All' | GalleryCategory>('All')
  const [open, setOpen] = useState<number | null>(null)

  const items = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((i) => i.category === active)),
    [active],
  )

  return (
    <section id="work" className="bg-ink px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.75rem,6.2vw,6.25rem)] lg:col-span-6">
            Our work.
          </h2>
          <div
            role="tablist"
            aria-label="Filter photos by category"
            className="flex flex-wrap gap-x-7 gap-y-3 lg:col-span-6 lg:justify-end"
          >
            {galleryCategories.map((cat) => {
              const selected = cat === active
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(cat)}
                  className={`relative pb-2 text-sm font-semibold tracking-wide transition-colors ${
                    selected ? 'text-bone' : 'text-ash hover:text-bone'
                  }`}
                >
                  {cat}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-signal transition-transform duration-300 ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>


        {/* Masonry-inspired composition via CSS columns. Re-keyed per filter for a soft swap. */}
        <ul
          key={active}
          className="swap-in mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {items.map((item, i) => (
            <li key={item.id} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${item.caption}, ${item.category}`}
                className="group relative block w-full overflow-hidden text-left"
              >
                <Media
                  src={item.src}
                  alt={item.alt}
                  placeholderLabel={`${item.category}, owner photo coming soon`}
                  className={`w-full ${ratioClass[item.ratio]}`}
                  imgClassName="transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/40" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full p-5 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  <span className="block text-lg font-semibold">{item.caption}</span>
                  <span className="block text-sm text-bone/70">{item.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onClose={() => setOpen(null)}
          onChange={setOpen}
        />
      )}
    </section>
  )
}
