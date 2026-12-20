import { useCallback, useEffect, useState } from 'react'
import { fetchOrders, removeOrder, type Order } from '@/entities/order'
import { submitNewOrder, type RequestedItem } from '@/features/create-order'
import { errorMessage } from '@/shared/api'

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
    const saved = await submitNewOrder(items)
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
