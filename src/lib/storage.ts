import type { Order } from '../types/order'

const KEY = 'buyer-portal-orders-v1'

export function readOrders(): Order[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]') as unknown
    return Array.isArray(value) ? value.filter(isOrder) : []
  } catch {
    return []
  }
}

function isOrder(value: unknown): value is Order {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'items' in value &&
    Array.isArray(value.items) &&
    'isCreatedLocally' in value &&
    value.isCreatedLocally === true
  )
}

export function writeOrders(orders: Order[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(orders))
  } catch {
    /* The current session still works when storage is unavailable. */
  }
}
