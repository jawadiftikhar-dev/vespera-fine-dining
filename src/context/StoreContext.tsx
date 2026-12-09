import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type {
  CartLine,
  Coupon,
  Order,
  Reservation,
  Review,
  Toast,
  UserAccount,
} from '../types'
import { demoOrders, demoReservations, demoUser } from '../data/seed'
import { seedReviews } from '../data/reviews'
import { coupons } from '../data/site'
import { cartCount, cartSubtotal } from '../lib/commerce'
import { STORAGE_KEYS, readStorage, writeStorage } from '../lib/storage'

type Result = { ok: boolean; message: string }

interface StoreValue {
  cart: CartLine[]
  count: number
  subtotal: number
  coupon: Coupon | null
  addToCart: (line: CartLine) => void
  updateQty: (key: string, qty: number) => void
  removeLine: (key: string) => void
  clearCart: () => void
  applyCoupon: (code: string) => Result
  removeCoupon: () => void
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  wishlist: string[]
  toggleWishlist: (slug: string, name?: string) => void
  isWishlisted: (slug: string) => boolean
  user: UserAccount | null
  users: UserAccount[]
  signIn: (email: string, password: string) => Result
  signUp: (name: string, email: string, password: string) => Result
  signOut: () => void
  updateProfile: (updates: Pick<UserAccount, 'name' | 'phone'>) => void
  orders: Order[]
  createOrder: (input: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order
  findOrder: (id: string) => Order | undefined
  reservations: Reservation[]
  createReservation: (input: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => Reservation
  cancelReservation: (id: string) => void
  reviews: Review[]
  addReview: (input: Pick<Review, 'name' | 'location' | 'rating' | 'title' | 'body' | 'visit' | 'dish'>) => void
  newsletter: string[]
  subscribe: (email: string) => Result
  saveEnquiry: (data: Record<string, string | number>) => void
  toasts: Toast[]
  notify: (message: string, type?: Toast['type'], actionLabel?: string, actionHref?: string) => void
  dismissToast: (id: number) => void
}

const StoreContext = createContext<StoreValue | null>(null)

function makeId(prefix: string, existing: string[] = []): string {
  let id = ''
  do {
    id = `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`
  } while (existing.includes(id))
  return id
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => readStorage(STORAGE_KEYS.cart, [] as CartLine[]))
  const [coupon, setCoupon] = useState<Coupon | null>(() => readStorage<Coupon | null>(STORAGE_KEYS.coupon, null))
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, [] as string[]))
  const [users, setUsers] = useState<UserAccount[]>(() =>
    readStorage(STORAGE_KEYS.users, [demoUser] as UserAccount[]),
  )
  const [sessionEmail, setSessionEmail] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.session, null),
  )
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, demoOrders as Order[]))
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    readStorage(STORAGE_KEYS.reservations, demoReservations as Reservation[]),
  )
  const [reviews, setReviews] = useState<Review[]>(() => readStorage(STORAGE_KEYS.reviews, seedReviews as Review[]))
  const [newsletter, setNewsletter] = useState<string[]>(() => readStorage(STORAGE_KEYS.newsletter, [] as string[]))
  const [enquiries, setEnquiries] = useState<Record<string, unknown>[]>(() =>
    readStorage(STORAGE_KEYS.enquiries, [] as Record<string, unknown>[]),
  )
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart])
  useEffect(() => writeStorage(STORAGE_KEYS.coupon, coupon), [coupon])
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist])
  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users])
  useEffect(() => writeStorage(STORAGE_KEYS.session, sessionEmail), [sessionEmail])
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders])
  useEffect(() => writeStorage(STORAGE_KEYS.reservations, reservations), [reservations])
  useEffect(() => writeStorage(STORAGE_KEYS.reviews, reviews), [reviews])
  useEffect(() => writeStorage(STORAGE_KEYS.newsletter, newsletter), [newsletter])
  useEffect(() => writeStorage(STORAGE_KEYS.enquiries, enquiries), [enquiries])

  const user = useMemo(() => users.find((entry) => entry.email === sessionEmail) ?? null, [users, sessionEmail])
  const count = useMemo(() => cartCount(cart), [cart])
  const subtotal = useMemo(() => cartSubtotal(cart), [cart])

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const notify = useCallback(
    (message: string, type: Toast['type'] = 'success', actionLabel?: string, actionHref?: string) => {
      const id = Date.now() + Math.random()
      setToasts((current) => [...current.slice(-2), { id, message, type, actionLabel, actionHref }])
      window.setTimeout(() => dismissToast(id), 4800)
    },
    [dismissToast],
  )

  const addToCart = useCallback((line: CartLine) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.key === line.key)
      if (existing) {
        return current.map((entry) =>
          entry.key === line.key ? { ...entry, qty: entry.qty + line.qty } : entry,
        )
      }
      return [...current, line]
    })
    setCartOpen(true)
  }, [])

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((current) =>
      qty <= 0
        ? current.filter((line) => line.key !== key)
        : current.map((line) => (line.key === key ? { ...line, qty } : line)),
    )
  }, [])

  const removeLine = useCallback((key: string) => {
    setCart((current) => current.filter((line) => line.key !== key))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setCoupon(null)
  }, [])

  const applyCoupon = useCallback(
    (code: string): Result => {
      const found = coupons.find((entry) => entry.code === code.trim().toUpperCase())
      if (!found) return { ok: false, message: 'That code is not recognised. Please try again.' }
      if (new Date(found.expires) < new Date()) return { ok: false, message: 'That code has expired.' }
      if (subtotal < found.minSubtotal) {
        return {
          ok: false,
          message: `This code needs a subtotal of ${new Intl.NumberFormat('da-DK').format(found.minSubtotal)} kr.`,
        }
      }
      setCoupon(found)
      return { ok: true, message: `${found.code} applied — ${found.description}.` }
    },
    [subtotal],
  )

  const removeCoupon = useCallback(() => setCoupon(null), [])

  const toggleWishlist = useCallback(
    (slug: string, name?: string) => {
      setWishlist((current) => {
        if (current.includes(slug)) {
          notify(name ? `${name} removed from your list.` : 'Removed from your list.', 'info')
          return current.filter((entry) => entry !== slug)
        }
        notify(name ? `${name} saved to your list.` : 'Saved to your list.')
        return [...current, slug]
      })
    },
    [notify],
  )

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist])

  const signIn = useCallback(
    (email: string, password: string): Result => {
      const found = users.find((entry) => entry.email.toLowerCase() === email.trim().toLowerCase())
      if (!found) return { ok: false, message: 'We do not have an account with that email.' }
      if (found.password !== password) return { ok: false, message: 'That password does not match.' }
      setSessionEmail(found.email)
      return { ok: true, message: `Welcome back, ${found.name.split(' ')[0]}.` }
    },
    [users],
  )

  const signUp = useCallback(
    (name: string, email: string, password: string): Result => {
      const cleanEmail = email.trim().toLowerCase()
      if (users.some((entry) => entry.email.toLowerCase() === cleanEmail)) {
        return { ok: false, message: 'An account with that email already exists. Try signing in.' }
      }
      const account: UserAccount = {
        name: name.trim(),
        email: cleanEmail,
        password,
        joined: new Date().toISOString().slice(0, 10),
      }
      setUsers((current) => [...current, account])
      setSessionEmail(cleanEmail)
      return { ok: true, message: `Welcome to Vespera, ${account.name.split(' ')[0]}.` }
    },
    [users],
  )

  const signOut = useCallback(() => {
    setSessionEmail(null)
    notify('You have been signed out.', 'info')
  }, [notify])

  const updateProfile = useCallback(
    (updates: Pick<UserAccount, 'name' | 'phone'>) => {
      if (!user) return
      setUsers((current) =>
        current.map((entry) =>
          entry.email === user.email ? { ...entry, name: updates.name, phone: updates.phone } : entry,
        ),
      )
      notify('Your details have been updated.')
    },
    [notify, user],
  )

  const createOrder = useCallback(
    (input: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
      const order: Order = {
        ...input,
        id: makeId('VSP', orders.map((entry) => entry.id)),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      }
      setOrders((current) => [order, ...current])
      return order
    },
    [orders],
  )

  const findOrder = useCallback(
    (id: string) => orders.find((entry) => entry.id.toLowerCase() === id.trim().toLowerCase()),
    [orders],
  )

  const createReservation = useCallback(
    (input: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Reservation => {
      const reservation: Reservation = {
        ...input,
        id: makeId('VSP-R', reservations.map((entry) => entry.id)),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      }
      setReservations((current) => [reservation, ...current])
      return reservation
    },
    [reservations],
  )

  const cancelReservation = useCallback(
    (id: string) => {
      setReservations((current) =>
        current.map((entry) => (entry.id === id ? { ...entry, status: 'cancelled' } : entry)),
      )
      notify('Your reservation has been cancelled. We hope to see you another evening.', 'info')
    },
    [notify],
  )

  const addReview = useCallback(
    (input: Pick<Review, 'name' | 'location' | 'rating' | 'title' | 'body' | 'visit' | 'dish'>) => {
      const review: Review = {
        ...input,
        id: `r-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        verified: false,
        mine: true,
      }
      setReviews((current) => [review, ...current])
      notify('Thank you — your evening is now on the wall.')
    },
    [notify],
  )

  const subscribe = useCallback(
    (email: string): Result => {
      const clean = email.trim().toLowerCase()
      if (newsletter.includes(clean)) {
        return { ok: true, message: 'You are already on the list — thank you.' }
      }
      setNewsletter((current) => [...current, clean])
      return { ok: true, message: 'You are on the list. A letter arrives a few times a year.' }
    },
    [newsletter],
  )

  const saveEnquiry = useCallback((data: Record<string, string | number>) => {
    const entry = { ...data, createdAt: new Date().toISOString() }
    setEnquiries((current) => [entry, ...current])
  }, [])

  const value: StoreValue = {
    cart,
    count,
    subtotal,
    coupon,
    addToCart,
    updateQty,
    removeLine,
    clearCart,
    applyCoupon,
    removeCoupon,
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    wishlist,
    toggleWishlist,
    isWishlisted,
    user,
    users,
    signIn,
    signUp,
    signOut,
    updateProfile,
    orders,
    createOrder,
    findOrder,
    reservations,
    createReservation,
    cancelReservation,
    reviews,
    addReview,
    newsletter,
    subscribe,
    saveEnquiry,
    toasts,
    notify,
    dismissToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
