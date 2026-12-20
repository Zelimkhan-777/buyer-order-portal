import type { Order } from '@/entities/order'
import { formatRubles } from '@/shared/lib'

interface OrderSummaryProps {
  order: Order
  matchedCount: number
  amount: number
  invoiceReady: boolean
}

export function OrderSummary({ order, matchedCount, amount, invoiceReady }: OrderSummaryProps) {
  return (
    <section className="summary-card card">
      <p className="eyebrow">{matchedCount ? 'Предварительный итог' : 'Стоимость заявки'}</p>
      <div className="summary-amount">{matchedCount ? formatRubles(amount) : 'Уточняется'}</div>
      <p className="summary-copy">
        {matchedCount
          ? `Учтены ${matchedCount} из ${order.items.length} позиций`
          : 'Цена появится после подбора товаров'}
      </p>
      {invoiceReady && (
        <a
          className="button button-primary invoice-button"
          href={`${import.meta.env.BASE_URL}invoice-demo.pdf`}
          download={order.invoice?.filename}
        >
          ↓ Скачать учебный счёт
        </a>
      )}
      <div className="payment-status">
        <span>Оплата</span>
        <strong className={order.paymentStatus === 'paid' ? 'payment-paid' : undefined}>
          {order.paymentStatus === 'paid' ? 'Оплачено' : 'Не оплачено'}
        </strong>
      </div>
    </section>
  )
}
