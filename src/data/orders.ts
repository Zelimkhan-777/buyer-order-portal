import rawOrder from './seed-order.json'
import type { Order, OrderItem } from '../types/order'

// The supplied JSON is the source of truth for the example order.
export const seedOrder: Order = {
  id: rawOrder.number,
  payer: rawOrder.payer,
  items: rawOrder.items as OrderItem[],
  invoice: rawOrder.invoice,
  paymentStatus: 'unpaid',
  isUserCreated: false,
}
