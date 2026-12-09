export type CategoryId = 'beginning' | 'sea' | 'land' | 'garden' | 'sweet'

export type Dietary = 'vegetarian' | 'vegan' | 'gluten-free' | 'dairy-free' | 'signature' | 'new'

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  price: number
  description: string
  longDescription: string
  image: string
  imageAlt: string
  ingredients: string[]
  allergens: string[]
  dietary: Dietary[]
  pairing: {
    name: string
    producer: string
    notes: string
    price: number
  }
  chefNote: string
  story: string
  season: string
  available: boolean
  signature?: boolean
}

export interface OptionChoice {
  id: string
  label: string
  delta: number
  note?: string
}

export interface OptionGroup {
  id: string
  label: string
  type: 'single' | 'multi'
  required?: boolean
  max?: number
  choices: OptionChoice[]
}

export interface Addon {
  id: string
  label: string
  price: number
  note?: string
}

export type ProductCategory = 'pantry' | 'tableware' | 'cellar' | 'gifts'

export interface Product {
  slug: string
  name: string
  price: number
  category: ProductCategory
  image: string
  description: string
  longDescription: string
  details: string[]
  optionGroups: OptionGroup[]
  addons: Addon[]
  badge?: string
}

export interface ShopItem {
  slug: string
  name: string
  kind: 'dish' | 'provision'
  price: number
  image: string
  description: string
  categoryLabel: string
  optionGroups: OptionGroup[]
  addons: Addon[]
  details: string[]
}

export interface CartSelection {
  groupId: string
  groupLabel: string
  choiceId: string
  choiceLabel: string
  delta: number
}

export interface CartLine {
  key: string
  slug: string
  name: string
  kind: 'dish' | 'provision'
  image: string
  unitPrice: number
  qty: number
  selections: CartSelection[]
  addons: { id: string; label: string; price: number }[]
  note?: string
}

export type FulfilmentMethod = 'pickup' | 'delivery'

export interface OrderCustomer {
  firstName: string
  lastName: string
  email: string
  phone: string
}

export interface OrderFulfilment {
  method: FulfilmentMethod
  location?: string
  address?: string
  postal?: string
  city?: string
  date: string
  time: string
}

export type OrderStatus = 'confirmed' | 'preparing' | 'ready' | 'completed'

export interface Order {
  id: string
  createdAt: string
  status: OrderStatus
  fulfilment: OrderFulfilment
  customer: OrderCustomer
  items: CartLine[]
  totals: {
    subtotal: number
    discount: number
    delivery: number
    total: number
  }
  couponCode?: string
  notes?: string
  userEmail?: string
}

export interface Reservation {
  id: string
  location: string
  guests: number
  date: string
  time: string
  name: string
  email: string
  phone: string
  occasion?: string
  dietary?: string
  notes?: string
  createdAt: string
  status: 'confirmed' | 'cancelled'
  userEmail?: string
}

export interface Review {
  id: string
  name: string
  location: string
  rating: number
  date: string
  title: string
  body: string
  visit: string
  verified: boolean
  dish?: string
  mine?: boolean
}

export interface ArticleBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'image' | 'list'
  text?: string
  items?: string[]
  image?: string
  caption?: string
  attribution?: string
}

export interface Article {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  image: string
  author: string
  authorRole: string
  content: ArticleBlock[]
}

export interface Chef {
  name: string
  role: string
  bio: string
  image: string
  since: string
  quote: string
}

export interface BranchLocation {
  slug: string
  name: string
  city: string
  country: string
  address: string
  postal: string
  phone: string
  email: string
  description: string
  longDescription: string
  image: string
  seats: number
  opened: string
  hours: { day: string; time: string }[]
  features: string[]
  transport: string[]
  map: { x: number; y: number; lat: number; lng: number }
  imageLead?: string
}

export interface Faq {
  category: string
  question: string
  answer: string
}

export interface PolicySection {
  id: string
  title: string
  paragraphs?: string[]
  list?: string[]
}

export interface PolicyDocument {
  slug: string
  title: string
  eyebrow: string
  intro: string
  updated: string
  sections: PolicySection[]
}

export interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
  actionLabel?: string
  actionHref?: string
}

export interface UserAccount {
  name: string
  email: string
  password: string
  phone?: string
  joined: string
}

export interface Coupon {
  code: string
  type: 'percent' | 'fixed' | 'shipping'
  value: number
  minSubtotal: number
  description: string
  expires: string
}


