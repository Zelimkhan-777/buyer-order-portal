import type { Invoice, Order, OrderItem, Payer } from '../model/types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value: unknown): value is string {
  return typeof value === 'string'
}

function isOptionalText(value: unknown): value is string | null {
  return value === null || isText(value)
}

function isMoney(value: unknown): value is number | null {
  return value === null || (Number.isSafeInteger(value) && Number(value) >= 0)
}

function isPayer(value: unknown): value is Payer {
  return (
    isRecord(value) &&
    isText(value.name) &&
    isText(value.inn) &&
    isText(value.kpp) &&
    isText(value.address) &&
    isText(value.email) &&
    typeof value.isFictional === 'boolean' &&
    isText(value.note)
  )
}

function isInvoice(value: unknown): value is Invoice | null {
  return (
    value === null ||
    (isRecord(value) &&
      isText(value.number) &&
      isText(value.filename) &&
      isText(value.url) &&
      typeof value.isTraining === 'boolean' &&
      isText(value.note))
  )
}

function isOrderItem(value: unknown): value is OrderItem {
  return (
    isRecord(value) &&
    Number.isSafeInteger(value.id) &&
    Number(value.id) > 0 &&
    isText(value.clientName) &&
    isOptionalText(value.supplierName) &&
    isOptionalText(value.supplierSku) &&
    Number.isSafeInteger(value.quantity) &&
    Number(value.quantity) > 0 &&
    isText(value.unit) &&
    isMoney(value.unitPriceKopecks) &&
    isMoney(value.lineTotalKopecks) &&
    isOptionalText(value.shippingEta) &&
    (value.status === 'matched' || value.status === 'pending')
  )
}

export function isOrder(value: unknown): value is Order {
  return (
    isRecord(value) &&
    isText(value.id) &&
    value.id.length > 0 &&
    (value.createdAt === undefined ||
      (isText(value.createdAt) && !Number.isNaN(Date.parse(value.createdAt)))) &&
    isPayer(value.payer) &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem) &&
    isInvoice(value.invoice) &&
    (value.paymentStatus === 'paid' || value.paymentStatus === 'unpaid') &&
    typeof value.isUserCreated === 'boolean'
  )
}
