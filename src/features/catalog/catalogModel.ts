import { catalog } from '../../data/orders'

export type CatalogProduct = (typeof catalog)[number]
export const categories = ['Все товары', 'Трубы', 'Фитинги', 'Клапаны'] as const
export type Category = (typeof categories)[number]

export function categoryOf(id: number): Exclude<Category, 'Все товары'> {
  return [1, 2, 8].includes(id) ? 'Трубы' : id === 9 ? 'Клапаны' : 'Фитинги'
}

export type BasketAction =
  { type: 'set'; id: number; quantity: number } | { type: 'remove'; id: number }

export function basketReducer(state: Record<number, number>, action: BasketAction) {
  const next = { ...state }
  if (action.type === 'remove') {
    delete next[action.id]
  } else {
    const quantity = Math.max(
      0,
      Math.min(999, Number.isFinite(action.quantity) ? action.quantity : 0),
    )
    if (quantity === 0) delete next[action.id]
    else next[action.id] = quantity
  }
  return next
}
