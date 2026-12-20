import { postOrder, type Order } from '@/entities/order'

export interface RequestedItem {
  catalogId: number
  quantity: number
}

export function submitNewOrder(items: RequestedItem[]): Promise<Order> {
  if (
    items.length === 0 ||
    items.some(
      ({ catalogId, quantity }) =>
        !Number.isSafeInteger(catalogId) ||
        !Number.isSafeInteger(quantity) ||
        quantity < 1 ||
        quantity > 999,
    )
  ) {
    throw new Error('Укажите целое количество от 1 до 999 для каждого товара.')
  }
  return postOrder(items.map(({ catalogId, quantity }) => ({ id: catalogId, quantity })))
}
