// Central business configuration. Only verified information lives here.

export const site = {
  name: 'C & J Auto Repair',
  brand: 'C & J',
  phone: '+1 973-623-1414',
  phoneHref: 'tel:+19736231414',
  address: {
    street: '1233 Broad St',
    city: 'Newark',
    region: 'NJ',
    postal: '07114',
    country: 'United States',
  },
  rating: 4.8,
  reviewCount: 519,
  // Opens a Google Maps search for the business. Replace with the exact
  // Google Business Profile / reviews URL once the owner provides it.
  mapsUrl:
    'https://www.google.com/maps/place/Victoria+and+Sons+Auto+Repair/@40.7189958,-74.1849388,17z/data=!3m1!4b1!4m6!3m5!1s0x89c2530e06eb7af5:0x975c2a2fd5644e6f!8m2!3d40.7189958!4d-74.1823639!16s%2Fg%2F1tksjq82?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D+NJ+07114',
  reviewsUrl:
    'https://www.google.com/maps/place/Victoria+and+Sons+Auto+Repair/@40.7189958,-74.1849388,17z/data=!3m1!4b1!4m6!3m5!1s0x89c2530e06eb7af5:0x975c2a2fd5644e6f!8m2!3d40.7189958!4d-74.1823639!16s%2Fg%2F1tksjq82?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3Dk+NJ+07114',

  // Hero media. When `video` is set it plays muted, looping and inline.
  // `poster` shows while the video loads or if playback fails; set `video`
  // to undefined to go back to the static `image`.
  hero: {
    image: '/images/hero/garage-hero.jpg',
    poster: '/images/hero/hero-poster.jpg',
    video: '/videos/hero.mp4' as string | undefined,
    imageAlt:
      'Illustrative video: two mechanics restoring a rusted classic car body in a workshop, sparks flying from a grinder',
  },

  // Appointment requests. Leave empty to run the form in preview mode.
  // Set to a form endpoint (Formspree, Resend route, etc.) that accepts a JSON POST.
  appointmentEndpoint: '',
} as const

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Our Work', id: 'work' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
] as const
