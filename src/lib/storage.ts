export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage may be unavailable */
  }
}

export const STORAGE_KEYS = {
  cart: 'vespera.cart.v1',
  wishlist: 'vespera.wishlist.v1',
  users: 'vespera.users.v1',
  session: 'vespera.session.v1',
  orders: 'vespera.orders.v1',
  reservations: 'vespera.reservations.v1',
  reviews: 'vespera.reviews.v1',
  newsletter: 'vespera.newsletter.v1',
  enquiries: 'vespera.enquiries.v1',
  coupon: 'vespera.coupon.v1',
  intro: 'vespera.intro.v1',
} as const
