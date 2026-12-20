import rawOrder from './seed-order.json'
import type { Order, OrderItem } from '../types/order'

// The supplied JSON is the source of truth for the example order.
export const seedOrder: Order = {
  id: rawOrder.number,
  payer: rawOrder.payer,
  items: rawOrder.items as OrderItem[],
  invoice: rawOrder.invoice,
  paymentStatus: 'unpaid',
  isCreatedLocally: false,
}

export const catalog = seedOrder.items.map(({ id, clientName, unit }) => ({
  id,
  name: clientName,
  unit,
}))
