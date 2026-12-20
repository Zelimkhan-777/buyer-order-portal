export type OrderStage = 'received' | 'matching' | 'partial' | 'invoice'

export interface OrderItem {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: 'matched' | 'pending'
}

export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface Invoice {
  number: string
  filename: string
  url: string
  isTraining: boolean
  note: string
}

export interface Order {
  id: string
  createdAt?: string
  payer: Payer
  items: OrderItem[]
  invoice: Invoice | null
  paymentStatus: 'unpaid' | 'paid'
  isCreatedLocally: boolean
}
