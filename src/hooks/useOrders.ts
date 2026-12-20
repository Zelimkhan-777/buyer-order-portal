import { useMemo, useState } from 'react'
import { seedOrder } from '../data/orders'
import { readOrders, writeOrders } from '../lib/storage'
import type { Order } from '../types/order'

export interface RequestedItem {
  catalogId: number
  quantity: number
}

export function useOrders() {
  const [createdOrders, setCreatedOrders] = useState<Order[]>(readOrders)
  const orders = useMemo(() => [seedOrder, ...createdOrders], [createdOrders])

  function createOrder(items: RequestedItem[]) {
    const now = new Date()
    const order: Order = {
      id: `NEW-${now.getTime().toString().slice(-8)}`,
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
      isCreatedLocally: true,
    }
    const next = [order, ...createdOrders]
    setCreatedOrders(next)
    writeOrders(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return order.id
  }
  function deleteOrder(id: string) {
    if (!createdOrders.some((order) => order.id === id && order.isCreatedLocally)) return false
    const next = createdOrders.filter((order) => order.id !== id)
    setCreatedOrders(next)
    writeOrders(next)
    return true
  }

  return { orders, createOrder, deleteOrder }
}
