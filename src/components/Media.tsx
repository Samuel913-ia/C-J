import { useState } from 'react'

interface MediaProps {
  src: string
  alt: string
  /** Applied to the wrapper. Give it a size (aspect ratio or height). */
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  /** Label shown when the image file is missing. */
  placeholderLabel?: string
  /** Render a plain dark block instead of the labeled placeholder (hero fallback). */
  quietFallback?: boolean
}

/**
 * Image with a graceful, clearly labeled placeholder. Until the owner's
 * photography is added, missing files never show a broken image icon and are
 * never presented as real photographs of the business.
 */
export function Media({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  placeholderLabel = 'Owner photo coming soon',
  quietFallback = false,
}: MediaProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    if (quietFallback) {
      return <div className={`bg-graphite ${className}`} aria-hidden="true" />
    }
    return (
      <div
        role="img"
        aria-label={`Placeholder image: ${alt}`}
        className={`placeholder-pattern relative flex items-end ${className}`}
      >
        <div className="p-4 text-xs leading-snug text-ash">
          <span className="block font-semibold tracking-wide text-bone/80">
            Placeholder
          </span>
          {placeholderLabel}
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
