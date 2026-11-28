# C & J Auto Repair

Premium website concept for C & J Auto Repair, Newark, NJ.
React, TypeScript, Vite, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Lucide React.

## Run

```bash
npm install
npm run dev      # development
npm run build    # type-check and production build
npm run preview  # serve the production build
```

## Add the real assets

| What | Where |
| --- | --- |
| Hero image (supplied reference) | `public/images/hero/garage-hero.jpg` |
| About photo | `public/images/workshop/about.jpg` |
| Service photos | `public/images/services/<service-id>.jpg` (names in `src/data/services.ts`) |
| Gallery photos | `public/images/gallery/`, `workshop/`, `vehicles/` |

Any image file that is missing renders a clearly labeled placeholder, so the
site can be reviewed before the shop's photography arrives.

The hero image is a concept visual. The hero shows a "Concept visual" note;
remove it from `src/components/Hero.tsx` once the shop's own photo is in place.

## Where content lives

- `src/data/site.ts` - business details, rating, Google Maps links, hero media, form endpoint.
- `src/data/services.ts` - services. Add an object to add a service; the form updates too.
- `src/data/gallery.ts` - gallery photos, categories, and layout ratios.

## Hero video later

Set `hero.video` in `src/data/site.ts` to an MP4 path (for example `/videos/hero.mp4`).
It plays muted, looping, and inline, with the hero image as poster and fallback.

## Before launch

- Appointment form: set `appointmentEndpoint` in `src/data/site.ts`. Until then the
  form runs in preview mode and tells the visitor to call instead of claiming it sent.
- Google links: replace `mapsUrl` / `reviewsUrl` with the exact Google Business Profile URL.
- Opening hours, certifications, and warranties are intentionally omitted until verified.
- Add the live site URL to the page metadata and structured data in `index.html`.
