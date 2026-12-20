import { useCallback, useEffect, useState } from 'react'
import { errorMessage } from '../api/client'
import { fetchOrders, postOrder, removeOrder } from '../api/orders'
import { seedOrder } from '../data/orders'
import type { Order } from '../types/order'

export interface RequestedItem {
  catalogId: number
  quantity: number
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const reload = useCallback(async (signal?: AbortSignal) => {
    setLoading(true)
    setLoadError(null)
    try {
      setOrders(await fetchOrders(signal))
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setLoadError(errorMessage(error))
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchOrders(controller.signal)
      .then((data) => {
        setOrders(data)
        setLoading(false)
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setLoadError(errorMessage(error))
        setLoading(false)
      })
    return () => controller.abort()
  }, [])

  async function createOrder(items: RequestedItem[]): Promise<string> {
    const now = new Date()
    const order: Order = {
      id: `NEW-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: now.toISOString(),
      payer: seedOrder.payer,
      items: items.map(({ catalogId, quantity }) => {
        const source = seedOrder.items.find((item) => item.id === catalogId)
        if (!source) throw new Error('Позиция каталога не найдена')
        return {
          ...source,
          quantity,
          supplierName: null,
          supplierSku: null,
          unitPriceKopecks: null,
          lineTotalKopecks: null,
          shippingEta: null,
          status: 'pending' as const,
        }
      }),
      invoice: null,
      paymentStatus: 'unpaid',
      isUserCreated: true,
    }
    const saved = await postOrder(order)
    setOrders((current) => [...current, saved])
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return saved.id
  }
  async function deleteOrder(id: string): Promise<boolean> {
    if (!orders.some((order) => order.id === id && order.isUserCreated)) return false
    await removeOrder(id)
    setOrders((current) => current.filter((order) => order.id !== id))
    return true
  }

  return { orders, loading, loadError, reload, createOrder, deleteOrder }
}
