import type { Addon, CartLine, CartSelection, Coupon, Dish, OptionGroup, Product, ShopItem } from '../types'
import { dishes, menuCategories } from '../data/menu'
import { productCategories, products } from '../data/products'

export const dishPortions: OptionGroup = {
  id: 'portion',
  label: 'Portion',
  type: 'single',
  required: true,
  choices: [
    { id: 'tasting', label: 'Tasting portion', delta: 0, note: 'As served in the dining room' },
    { id: 'full', label: 'Full portion', delta: 120, note: 'A little more generous' },
    { id: 'share', label: 'To share', delta: 180, note: 'Serves two' },
  ],
}

export const dishAddons: Addon[] = [
  { id: 'caviar', label: 'Oscietra caviar, 10g', price: 180 },
  { id: 'truffle', label: 'Winter truffle, shaved', price: 95 },
  { id: 'pairing', label: 'Two-glass wine pairing', price: 295, note: 'Chosen by Ingrid' },
]

export function getDish(slug: string): Dish | undefined {
  return dishes.find((dish) => dish.slug === slug)
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function dishToShopItem(dish: Dish): ShopItem {
  return {
    slug: dish.slug,
    name: dish.name,
    kind: 'dish',
    price: dish.price,
    image: dish.image,
    description: dish.description,
    categoryLabel: menuCategories.find((c) => c.id === dish.category)?.label ?? 'Kitchen',
    optionGroups: [dishPortions],
    addons: dishAddons,
    details: [dish.season, 'Serves one', `Allergens: ${dish.allergens.join(', ') || 'none declared'}`],
  }
}

export function productToShopItem(product: Product): ShopItem {
  return {
    slug: product.slug,
    name: product.name,
    kind: 'provision',
    price: product.price,
    image: product.image,
    description: product.description,
    categoryLabel: productCategories.find((c) => c.id === product.category)?.label ?? 'Pantry',
    optionGroups: product.optionGroups,
    addons: product.addons,
    details: product.details,
  }
}

export function getShopItem(slug: string): ShopItem | undefined {
  const dish = getDish(slug)
  if (dish) return dishToShopItem(dish)
  const product = getProduct(slug)
  if (product) return productToShopItem(product)
  return undefined
}

export const shopItems: ShopItem[] = [
  ...dishes.map(dishToShopItem),
  ...products.map(productToShopItem),
]

export function defaultSelections(item: ShopItem): Record<string, string[]> {
  const selections: Record<string, string[]> = {}
  item.optionGroups.forEach((group) => {
    if (group.required && group.type === 'single') {
      selections[group.id] = [group.choices[0].id]
    } else {
      selections[group.id] = []
    }
  })
  return selections
}

export function flattenSelections(item: ShopItem, selections: Record<string, string[]>): CartSelection[] {
  return item.optionGroups.flatMap((group) =>
    (selections[group.id] ?? []).flatMap((choiceId) => {
      const choice = group.choices.find((c) => c.id === choiceId)
      if (!choice) return []
      return [
        {
          groupId: group.id,
          groupLabel: group.label,
          choiceId: choice.id,
          choiceLabel: choice.label,
          delta: choice.delta,
        },
      ]
    }),
  )
}

export function unitPriceFor(
  base: number,
  selections: Record<string, string[]>,
  addons: string[],
  item: ShopItem,
): number {
  let total = base
  item.optionGroups.forEach((group) => {
    ;(selections[group.id] ?? []).forEach((id) => {
      const choice = group.choices.find((c) => c.id === id)
      if (choice) total += choice.delta
    })
  })
  addons.forEach((id) => {
    const addon = item.addons.find((a) => a.id === id)
    if (addon) total += addon.price
  })
  return total
}

export function buildCartLine(
  item: ShopItem,
  selections: Record<string, string[]>,
  addonIds: string[],
  qty: number,
  note: string,
): CartLine {
  const picked = flattenSelections(item, selections)
  const addons = addonIds
    .map((id) => item.addons.find((a) => a.id === id))
    .filter((a): a is Addon => Boolean(a))
    .map((a) => ({ id: a.id, label: a.label, price: a.price }))
  const unitPrice = unitPriceFor(item.price, selections, addonIds, item)
  const key = [
    item.slug,
    ...picked.map((p) => `${p.groupId}:${p.choiceId}`).sort(),
    ...addons.map((a) => `addon:${a.id}`).sort(),
    note.trim().toLowerCase(),
  ].join('|')
  return {
    key,
    slug: item.slug,
    name: item.name,
    kind: item.kind,
    image: item.image,
    unitPrice,
    qty,
    selections: picked,
    addons,
    note: note.trim() || undefined,
  }
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0)
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)
}

export function discountFor(coupon: Coupon | null, subtotal: number): number {
  if (!coupon) return 0
  if (coupon.type === 'percent') return Math.round((subtotal * coupon.value) / 100)
  if (coupon.type === 'fixed') return Math.min(coupon.value, subtotal)
  return 0
}

export function deliveryFor(subtotal: number, method: 'pickup' | 'delivery', coupon: Coupon | null): number {
  if (method === 'pickup') return 0
  if (coupon?.type === 'shipping') return 0
  if (subtotal >= 750) return 0
  return 45
}

export const reservationTimes = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00']

export function slotsFor(branchSlug: string, date: string): { time: string; available: boolean }[] {
  let seed = 0
  const input = `${branchSlug}-${date}`
  for (let i = 0; i < input.length; i++) seed = (seed * 31 + input.charCodeAt(i)) % 9973
  return reservationTimes.map((time, index) => ({
    time,
    available: (seed + index * 17 + branchSlug.length * 3) % 7 !== 0,
  }))
}

export function isClosedDay(date: string): boolean {
  const d = new Date(`${date}T12:00:00`)
  const day = d.getDay()
  return day === 0 || day === 1
}

export const orderStatusSteps = [
  { id: 'confirmed', label: 'Order received', note: 'Your order is with the kitchen.' },
  { id: 'preparing', label: 'In the kitchen', note: 'Everything is being prepared by hand.' },
  { id: 'ready', label: 'Ready', note: 'Packed and waiting for you or the courier.' },
  { id: 'completed', label: 'Completed', note: 'We hope it was a good evening.' },
] as const

export function statusIndex(status: string): number {
  const idx = orderStatusSteps.findIndex((step) => step.id === status)
  return idx < 0 ? 0 : idx
}
