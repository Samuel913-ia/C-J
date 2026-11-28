import { site } from '../data/site'
import { Media } from './Media'

/**
 * Hero visual. Renders a looping muted video when `site.hero.video` is set,
 * with the hero image as poster and as the fallback if playback fails.
 * Otherwise renders the static image. Both support the same GSAP layers.
 */
export default function HeroMedia() {
  const { image, poster, video, imageAlt } = site.hero

  if (video) {
    return (
      <video
        className="h-full w-full object-cover"
        src={video}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={imageAlt}
      />
    )
  }

  return (
    <Media
      src={image}
      alt={imageAlt}
      loading="eager"
      quietFallback
      className="h-full w-full"
      imgClassName="hero-kb"
    />
  )
}
