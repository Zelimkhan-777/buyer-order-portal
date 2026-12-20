import { apiRequest } from '@/shared/api'
import type { Order } from '../model/types'
import { isOrder } from './validateOrder'

export async function fetchOrders(signal?: AbortSignal): Promise<Order[]> {
  const data = await apiRequest<unknown>('/orders', { signal })
  if (!Array.isArray(data) || !data.every(isOrder)) {
    throw new Error('Сервер вернул некорректный список заявок.')
  }
  return data
}

export async function postOrder(items: { id: number; quantity: number }[]): Promise<Order> {
  const data = await apiRequest<unknown>('/orders', {
    method: 'POST',
    body: JSON.stringify({ items }),
  })
  if (!isOrder(data)) throw new Error('Сервер не подтвердил создание заявки.')
  return data
}

export function removeOrder(id: string): Promise<void> {
  return apiRequest<void>(`/orders/${encodeURIComponent(id)}`, { method: 'DELETE' })
}
