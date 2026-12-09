export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim())
}

export function isPhone(value: string): boolean {
  return value.replace(/[^\d]/g, '').length >= 7
}

export function required(value: string | number | undefined | null): boolean {
  return value !== undefined && value !== null && String(value).trim().length > 0
}

export function isPostal(value: string): boolean {
  return value.trim().length >= 4
}

export function isCardNumber(value: string): boolean {
  return value.replace(/\s/g, '').length === 16
}

export function isExpiry(value: string): boolean {
  const match = value.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/)
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1)
}

export function isCvc(value: string): boolean {
  return /^\d{3,4}$/.test(value.trim())
}
