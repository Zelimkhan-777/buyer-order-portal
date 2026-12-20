import { postOrder, seedOrder, type Order } from '@/entities/order'

export interface RequestedItem {
  catalogId: number
  quantity: number
}

export function submitNewOrder(items: RequestedItem[]): Promise<Order> {
  const order: Order = {
    id: `NEW-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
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
  return postOrder(order)
}
