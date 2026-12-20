import { apiRequest } from '@/shared/api'
import type { Order } from '../model/types'

function isOrder(value: unknown): value is Order {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'items' in value &&
    Array.isArray(value.items)
  )
}

export async function fetchOrders(signal?: AbortSignal): Promise<Order[]> {
  const data = await apiRequest<unknown>('/orders', { signal })
  if (!Array.isArray(data) || !data.every(isOrder)) {
    throw new Error('Сервер вернул некорректный список заявок.')
  }
  return data
}

export async function postOrder(order: Order): Promise<Order> {
  const data = await apiRequest<unknown>('/orders', {
    method: 'POST',
    body: JSON.stringify(order),
  })
  if (!isOrder(data)) throw new Error('Сервер не подтвердил создание заявки.')
  return data
}

export function removeOrder(id: string): Promise<void> {
  return apiRequest<void>(`/orders/${encodeURIComponent(id)}`, { method: 'DELETE' })
}
