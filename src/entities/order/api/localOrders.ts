import { seedOrder } from '../model/seedOrder'
import type { Order, OrderItem } from '../model/types'
import { isOrder } from './validateOrder'

const storageKey = 'buyer-order-portal-orders-v1'
const products = new Map(seedOrder.items.map((item) => [item.id, item]))

function readOrders(): Order[] {
  try {
    const saved = window.localStorage.getItem(storageKey)
    if (!saved) return []
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed)
      ? parsed.filter((order): order is Order => isOrder(order) && order.isUserCreated)
      : []
  } catch {
    throw new Error('Не удалось прочитать заявки из браузера. Проверьте доступ к хранилищу.')
  }
}

function saveOrders(orders: Order[]): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(orders))
  } catch {
    throw new Error('Не удалось сохранить заявку в браузере. Проверьте доступное место.')
  }
}

export function getLocalOrders(): Order[] {
  return [seedOrder, ...readOrders()]
}

export function createLocalOrder(items: { id: number; quantity: number }[]): Order {
  if (!items.length || items.length > products.size) throw new Error('Выберите товары для заявки.')
  const seen = new Set<number>()
  const orderItems: OrderItem[] = items.map(({ id, quantity }) => {
    const source = products.get(id)
    if (
      !source ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 999 ||
      seen.has(id)
    ) {
      throw new Error('Проверьте товары и количество в заявке.')
    }
    seen.add(id)
    return {
      ...source,
      quantity,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending',
    }
  })

  const order: Order = {
    id: `NEW-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    payer: seedOrder.payer,
    items: orderItems,
    invoice: null,
    paymentStatus: 'unpaid',
    isUserCreated: true,
  }
  saveOrders([...readOrders(), order])
  return order
}

export function deleteLocalOrder(id: string): void {
  const orders = readOrders()
  if (!orders.some((order) => order.id === id)) throw new Error('Заявка не найдена.')
  saveOrders(orders.filter((order) => order.id !== id))
}
