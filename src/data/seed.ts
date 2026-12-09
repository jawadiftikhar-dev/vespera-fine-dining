import type { CartLine, Order, Reservation, UserAccount } from '../types'

function line(
  key: string,
  slug: string,
  name: string,
  kind: 'dish' | 'provision',
  image: string,
  unitPrice: number,
  qty: number,
): CartLine {
  return { key, slug, name, kind, image, unitPrice, qty, selections: [], addons: [] }
}

export const demoUser: UserAccount = {
  name: 'Alex Rivera',
  email: 'demo@vespera.dk',
  password: 'vespera',
  phone: '+45 20 18 44 12',
  joined: '2024-03-12',
}

export const demoOrders: Order[] = [
  {
    id: 'VSP-2621',
    createdAt: '2026-12-06T18:10:00.000Z',
    status: 'preparing',
    fulfilment: {
      method: 'pickup',
      location: 'copenhagen',
      date: '2026-12-07',
      time: '18:30',
    },
    customer: {
      firstName: 'Alex',
      lastName: 'Rivera',
      email: 'demo@vespera.dk',
      phone: '+45 20 18 44 12',
    },
    items: [
      line('seq-bread', 'sourdough-cultured-butter', 'Sourdough & Cultured Butter', 'provision', 'bread', 145, 1),
      line('seq-oil', 'cold-pressed-rapeseed-oil', 'Cold-Pressed Rapeseed Oil', 'provision', 'oil', 185, 1),
    ],
    totals: { subtotal: 330, discount: 33, delivery: 0, total: 297 },
    couponCode: 'WELCOME10',
    userEmail: 'demo@vespera.dk',
    notes: 'Leave with the host desk, thank you.',
  },
  {
    id: 'VSP-2608',
    createdAt: '2026-11-21T09:42:00.000Z',
    status: 'completed',
    fulfilment: {
      method: 'delivery',
      address: 'Bredgade 14, 3.',
      postal: '1260',
      city: 'København K',
      date: '2026-11-22',
      time: '12:00 – 13:00',
    },
    customer: {
      firstName: 'Alex',
      lastName: 'Rivera',
      email: 'demo@vespera.dk',
      phone: '+45 20 18 44 12',
    },
    items: [
      line('seq-gift', 'vespera-table-gift', 'The Vespera Table', 'provision', 'service-canapes', 895, 1),
    ],
    totals: { subtotal: 895, discount: 0, delivery: 0, total: 895 },
    userEmail: 'demo@vespera.dk',
  },
]

export const demoReservations: Reservation[] = [
  {
    id: 'VSP-R-2038',
    location: 'copenhagen',
    guests: 2,
    date: '2026-12-18',
    time: '19:30',
    name: 'Alex Rivera',
    email: 'demo@vespera.dk',
    phone: '+45 20 18 44 12',
    occasion: 'Anniversary',
    dietary: 'No shellfish',
    notes: 'Quiet corner if possible.',
    createdAt: '2026-11-30T10:15:00.000Z',
    status: 'confirmed',
    userEmail: 'demo@vespera.dk',
  },
]
