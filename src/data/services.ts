// Add a new service by appending an object here. The Services section and the
// appointment form's service list both read from this file.

export interface Service {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
}

export const services: Service[] = [
  {
    id: 'automotive-repair',
    title: 'Automotive Repair',
    description:
      'Mechanical repair from a team that explains the problem and the fix in plain language, so you know exactly where your vehicle stands.',
    image: '/images/services/automotive-repair.jpg',
    imageAlt: 'Illustrative image: mechanic using a socket wrench on an open engine bay',
  },
  {
    id: 'oil-changes',
    title: 'Oil Changes',
    description:
      'Efficient oil changes that keep your engine protected and your day moving.',
    image: '/images/services/oil-changes.jpg',
    imageAlt: 'Illustrative image: oil draining from a lifted car into a drain pan',
  },
  {
    id: 'automotive-paint-work',
    title: 'Automotive Paint Work',
    description:
      'Paint work done with care, restoring the finish your vehicle deserves.',
    image: '/images/services/automotive-paint-work.jpg',
    imageAlt: 'Illustrative image: painter in a respirator spraying a car door inside a paint booth',
  },
]
