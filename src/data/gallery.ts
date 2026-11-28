// Central gallery configuration.
//
// To use the owner's real photographs:
//   1. Drop files into public/images/gallery/ (or workshop/, vehicles/).
//   2. Update `src`, `alt` and `caption` for each item below.
// Items whose image file is missing render a clearly labeled placeholder,
// so the layout can be reviewed before the photography arrives.

export type GalleryCategory =
  | 'Workshop'
  | 'Vehicles'
  | 'Mechanical Repairs'
  | 'Paint Work'

export type GalleryRatio = 'portrait' | 'landscape' | 'square' | 'tall'

export interface GalleryItem {
  id: string
  src: string
  alt: string
  caption: string
  category: GalleryCategory
  ratio: GalleryRatio
}

export const galleryCategories: Array<'All' | GalleryCategory> = [
  'All',
  'Workshop',
  'Vehicles',
  'Mechanical Repairs',
  'Paint Work',
]

export const galleryItems: GalleryItem[] = [
  { id: 'g01', src: '/images/workshop/workshop-01.jpg', alt: 'Yellow shop sign above the service bays at 1233 Broad St, Newark', caption: 'The shop sign', category: 'Workshop', ratio: 'landscape' },
  { id: 'g02', src: '/images/gallery/repair-01.jpg', alt: 'Black Jeep with the hood open while a mechanic works on its front lights', caption: 'Lighting upgrade', category: 'Mechanical Repairs', ratio: 'portrait' },
  { id: 'g03', src: '/images/gallery/paint-01.jpg', alt: 'Pickup truck freshly painted yellow inside the paint booth, windows masked', caption: 'Fresh coat in the booth', category: 'Paint Work', ratio: 'portrait' },
  { id: 'g04', src: '/images/vehicles/vehicle-03.jpg', alt: 'Gray Mercedes SUV parked on Broad Street', caption: 'Mercedes SUV', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g05', src: '/images/workshop/workshop-02.jpg', alt: 'Two men standing in front of the open service bays on Broad Street', caption: 'In front of the shop', category: 'Workshop', ratio: 'portrait' },
  { id: 'g06', src: '/images/gallery/repair-02.jpg', alt: 'Black Hyundai SUV with the hood open and an oil change in progress', caption: 'Oil change', category: 'Mechanical Repairs', ratio: 'portrait' },
  { id: 'g07', src: '/images/gallery/paint-02.jpg', alt: 'White sedan with a glossy fresh paint finish in the shop', caption: 'Glossy white finish', category: 'Paint Work', ratio: 'square' },
  { id: 'g08', src: '/images/vehicles/vehicle-04.jpg', alt: 'Light blue sports SUV outside the shop', caption: 'Blue finish', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g09', src: '/images/workshop/workshop-03.jpg', alt: 'Service bays lit at night with vehicles inside and on lifts', caption: 'Service bays after dark', category: 'Workshop', ratio: 'landscape' },
  { id: 'g10', src: '/images/gallery/repair-03.jpg', alt: 'White Porsche SUV with the hood open and a headlight being checked', caption: 'Headlight work', category: 'Mechanical Repairs', ratio: 'landscape' },
  { id: 'g11', src: '/images/gallery/paint-03.jpg', alt: 'SUV rear masked with tape and paper during a paint job', caption: 'Masked and prepped', category: 'Paint Work', ratio: 'square' },
  { id: 'g12', src: '/images/vehicles/vehicle-01.jpg', alt: 'Front corner of a white sedan with collision damage', caption: 'Collision damage', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g13', src: '/images/workshop/workshop-04.jpg', alt: 'View from inside an open service bay toward the parking lot', caption: 'Open bay', category: 'Workshop', ratio: 'landscape' },
  { id: 'g14', src: '/images/gallery/repair-04.jpg', alt: 'Mechanic servicing a driveshaft and universal joint with hand tools', caption: 'Driveshaft service', category: 'Mechanical Repairs', ratio: 'tall' },
  { id: 'g15', src: '/images/gallery/paint-04.jpg', alt: 'Blue sedan with a fresh finish and front lip in the paint booth', caption: 'Blue sedan, finished', category: 'Paint Work', ratio: 'portrait' },
  { id: 'g16', src: '/images/vehicles/vehicle-02.jpg', alt: 'Black sedan with front-end damage on a flatbed', caption: 'Arriving by flatbed', category: 'Vehicles', ratio: 'square' },
  { id: 'g17', src: '/images/workshop/workshop-05.jpg', alt: 'Team unloading a wrapped vehicle shell from a box truck', caption: 'Unloading a vehicle', category: 'Workshop', ratio: 'portrait' },
  { id: 'g18', src: '/images/vehicles/vehicle-05.jpg', alt: 'Blue sedan with heavy door and rear panel damage in the shop', caption: 'Before repair', category: 'Vehicles', ratio: 'square' },
  { id: 'g19', src: '/images/vehicles/vehicle-06.jpg', alt: "White sports car with a technician seated in the driver's seat", caption: 'Sports car in the lot', category: 'Vehicles', ratio: 'square' },
  { id: 'g20', src: '/images/gallery/paint-05.jpg', alt: 'Front of a purple SUV with a deep glossy paint finish', caption: 'Candy purple finish', category: 'Paint Work', ratio: 'portrait' },
  { id: 'g21', src: '/images/vehicles/vehicle-07.jpg', alt: 'Silver SUV in the yard with a repainted dark front fender and the shop sign behind it', caption: 'Fender repaint in progress', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g22', src: '/images/vehicles/vehicle-08.jpg', alt: 'Black Jeep Wrangler parked under the covered bay with the door open', caption: 'Jeep in the bay', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g23', src: '/images/vehicles/vehicle-09.jpg', alt: 'Yellow minivan with the rear body stripped down to the frame for collision repair', caption: 'Rear collision repair', category: 'Vehicles', ratio: 'square' },
  { id: 'g24', src: '/images/gallery/repair-05.jpg', alt: 'White Jeep SUV idling in the service bay with exhaust smoke behind it', caption: 'Exhaust check', category: 'Mechanical Repairs', ratio: 'portrait' },
  { id: 'g25', src: '/images/gallery/repair-06.jpg', alt: 'Mechanic working under the raised hood of a white semi truck cab', caption: 'Heavy truck repair', category: 'Mechanical Repairs', ratio: 'landscape' },
  { id: 'g26', src: '/images/gallery/repair-07.jpg', alt: 'Blue Jeep Rubicon with a new aftermarket grille and steel bumper being installed', caption: 'Jeep front-end upgrade', category: 'Mechanical Repairs', ratio: 'square' },
  { id: 'g27', src: '/images/gallery/repair-08.jpg', alt: 'Front of a Dodge Challenger with the bumper cover removed and headlights exposed', caption: 'Headlight and bumper work', category: 'Mechanical Repairs', ratio: 'landscape' },
  { id: 'g28', src: '/images/workshop/workshop-06.jpg', alt: 'View through the service window of a mechanic working under a lifted car', caption: 'Inside the shop', category: 'Workshop', ratio: 'portrait' },
  { id: 'g29', src: '/images/vehicles/vehicle-10.jpg', alt: 'White Corvette parked in the yard with the shop sign in the background', caption: 'White Corvette', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g30', src: '/images/gallery/paint-06.jpg', alt: 'Yellow Ford sedan in the paint booth with the new bumper cover held up for prep', caption: 'Bumper prep in the booth', category: 'Paint Work', ratio: 'portrait' },
  { id: 'g31', src: '/images/vehicles/vehicle-11.jpg', alt: 'White Honda CR-V parked on the sidewalk outside the shop', caption: 'White Honda CR-V', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g32', src: '/images/vehicles/vehicle-12.jpg', alt: 'Maroon Ford Explorer parked in the shop yard', caption: 'Ford Explorer', category: 'Vehicles', ratio: 'portrait' },
  { id: 'g33', src: '/images/vehicles/vehicle-13.jpg', alt: 'Dark blue Lexus RX with the rear bumper cover removed for collision repair', caption: 'Rear bumper off', category: 'Vehicles', ratio: 'landscape' },
  { id: 'g34', src: '/images/vehicles/vehicle-14.jpg', alt: 'White Mercedes sedan with rear quarter panel damage', caption: 'Quarter panel damage', category: 'Vehicles', ratio: 'portrait' },
]
