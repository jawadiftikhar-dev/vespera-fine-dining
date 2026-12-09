import type { Coupon } from '../types'

export const brand = {
  name: 'Vespera',
  tagline: 'An evening, considered.',
  email: 'hello@vespera.dk',
  phone: '+45 33 12 41 00',
  address: 'Havnegade 41, 1058 København K',
  instagram: 'https://instagram.com',
  guide: 'Two Michelin stars · A Green Star',
  founded: 'Copenhagen · since 2016',
}

export const primaryNav = [
  { label: 'Our story', to: '/story' },
  { label: 'The menu', to: '/menu' },
  { label: 'Journal', to: '/journal' },
  { label: 'Visit', to: '/locations' },
]

export const menuLinks = [
  { label: 'Home', to: '/', index: '01' },
  { label: 'Our story', to: '/story', index: '02' },
  { label: 'Culinary philosophy', to: '/philosophy', index: '03' },
  { label: 'The menu', to: '/menu', index: '04' },
  { label: 'Seasonal menu', to: '/seasonal', index: '05' },
  { label: 'Chef & team', to: '/team', index: '06' },
  { label: 'Gallery', to: '/gallery', index: '07' },
  { label: 'Journal', to: '/journal', index: '08' },
]

export const experienceLinks = [
  { label: 'Reserve a table', to: '/reservations' },
  { label: 'Private dining', to: '/private-dining' },
  { label: 'Catering', to: '/catering' },
  { label: 'Our locations', to: '/locations' },
  { label: 'Order the pantry', to: '/order' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
]

export const coupons: Coupon[] = [
  {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    description: '10% off your first pantry order',
    expires: '2027-12-31',
  },
  {
    code: 'FIRE250',
    type: 'fixed',
    value: 250,
    minSubtotal: 900,
    description: '250 kr. off orders over 900 kr.',
    expires: '2027-03-31',
  },
  {
    code: 'WINTER15',
    type: 'percent',
    value: 15,
    minSubtotal: 1200,
    description: '15% off the winter table, orders over 1,200 kr.',
    expires: '2027-02-28',
  },
  {
    code: 'FREESHIP',
    type: 'shipping',
    value: 45,
    minSubtotal: 0,
    description: 'Complimentary delivery',
    expires: '2027-06-30',
  },
]

export const privateSpaces = [
  {
    slug: 'grain-room',
    name: 'The Grain Room',
    location: 'Copenhagen',
    seats: '8 – 18 guests',
    price: 'From 1,650 kr. per guest',
    image: 'long-table',
    description:
      'A panelled room above the dining room, with its own entrance, open fire and a long oak table. The original grain chutes are still in the wall. Menus are written for the room, with a wine pairing chosen at the table.',
    features: ['Private entrance', 'Open fire', 'Own sommelier', 'Screen and sound system on request'],
  },
  {
    slug: 'cellar',
    name: 'The Cellar',
    location: 'Copenhagen',
    seats: '6 – 10 guests',
    price: 'From 2,100 kr. per guest',
    image: 'bar-warm',
    description:
      'Dinner among four thousand bottles. A single table in the stone cellar, lit by candles, with the chef cooking over a small charcoal hearth at the end of the room. It is the most intimate room we have, and the hardest to book.',
    features: ['Chef’s counter', 'Cellar tour', 'Bespoke wine pairing', 'Available Tuesday – Saturday'],
  },
  {
    slug: 'river-room',
    name: 'The River Room',
    location: 'Aarhus',
    seats: '10 – 24 guests',
    price: 'From 1,450 kr. per guest',
    image: 'dining-aarhus',
    description:
      'A light-filled room with windows on two sides and a terrace over the river. Suitable for long lunches, presentations and celebrations. The kitchen can serve a seated dinner or a standing menu of canapés.',
    features: ['River terrace', 'Natural light', 'Projector', 'Accessible entrance'],
  },
  {
    slug: 'salon',
    name: 'The Salon',
    location: 'Stockholm',
    seats: '6 – 12 guests',
    price: 'From 1,750 kr. per guest',
    image: 'dining-mirror',
    description:
      'A low-lit salon behind the bar, with a mirrored ceiling and a single round table. The menu leans on the Baltic and the cellar, and the room comes with a dedicated host for the evening.',
    features: ['Dedicated host', 'Champagne list', 'Round table', 'Private bar'],
  },
]

export const cateringPackages = [
  {
    name: 'The Morning Table',
    price: 'From 285 kr. per guest',
    minimum: '12 guests',
    description: 'Sourdough, cultured butter, seasonal preserves, fruit, yogurt and coffee, delivered ready to serve.',
    includes: ['Two breads', 'Cultured butter', 'Seasonal preserves', 'Fruit & yogurt', 'Coffee by the litre'],
  },
  {
    name: 'The Long Lunch',
    price: 'From 545 kr. per guest',
    minimum: '10 guests',
    description: 'A three-course lunch, delivered cold with simple finishing instructions, or served by our team.',
    includes: ['Three courses', 'Bread & butter', 'Water & glassware', 'Menu cards', 'Optional service team'],
  },
  {
    name: 'The Evening Table',
    price: 'From 895 kr. per guest',
    minimum: '8 guests',
    description: 'Our signature canapés, a sharing main and dessert, delivered in linen-lined boxes with wine pairings.',
    includes: ['Six canapés per guest', 'Sharing main', 'Dessert', 'Wine pairing', 'Linen packaging'],
  },
  {
    name: 'The Celebration',
    price: 'From 1,450 kr. per guest',
    minimum: '20 guests',
    description: 'A full event, cooked on site by our team: canapés, seated dinner, wine service and a dedicated event host.',
    includes: ['On-site kitchen team', 'Four-course dinner', 'Wine service', 'Event host', 'Table styling'],
  },
]

export const repository = {
  owner: 'jawadiftikhar-dev',
  name: 'vespera-fine-dining',
  url: 'https://github.com/jawadiftikhar-dev/vespera-fine-dining',
  download: 'https://github.com/jawadiftikhar-dev/vespera-fine-dining/archive/refs/heads/main.zip',
  live: 'https://jawadiftikhar-dev.github.io/vespera-fine-dining/',
  author: {
    name: 'Jawad Iftikhar',
    url: 'https://www.jawadiftikhar.com',
  },
} as const

export const occasions = [
  'Just dinner',
  'Birthday',
  'Anniversary',
  'Business',
  'Celebration',
  'Other',
]
