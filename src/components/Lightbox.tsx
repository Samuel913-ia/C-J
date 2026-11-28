import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { GalleryItem } from '../data/gallery'
import { setScrollLocked } from '../lib/scroll'
import { Media } from './Media'

interface LightboxProps {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onChange: (index: number) => void
}

export default function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const count = items.length

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    setScrollLocked(true)
    closeRef.current?.focus()
    return () => {
      setScrollLocked(false)
      previouslyFocused?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % count)
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, count, onChange, onClose])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}: ${item.caption}`}
      className="swap-in fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <p className="text-sm text-ash">
          {index + 1} / {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="p-2 text-bone transition-colors hover:text-signal"
        >
          <X size={28} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation()
            onChange((index - 1 + count) % count)
          }}
          className="absolute left-2 z-10 p-3 text-bone transition-colors hover:text-signal md:left-8"
        >
          <ChevronLeft size={36} />
        </button>

        <figure
          key={item.id}
          className="swap-in flex max-h-full max-w-full flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <Media
            src={item.src}
            alt={item.alt}
            loading="eager"
            imgClassName="!h-auto !max-h-[72vh] !w-auto !max-w-full object-contain"
            className="flex max-h-[72vh] min-h-[40vh] w-[min(88vw,70rem)] items-center justify-center"
          />
          <figcaption className="mt-5 text-center text-sm text-ash">
            <span className="text-bone">{item.caption}</span>
            <span className="mx-3 inline-block h-3 w-px bg-bone/30" aria-hidden="true" />
            {item.category}
          </figcaption>
        </figure>

        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation()
            onChange((index + 1) % count)
          }}
          className="absolute right-2 z-10 p-3 text-bone transition-colors hover:text-signal md:right-8"
        >
          <ChevronRight size={36} />
        </button>
      </div>
      <div className="h-8 md:h-12" />
    </div>
  )
}
