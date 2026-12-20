import { formatRubles } from '../../lib/format'
import type { Order } from '../../types/order'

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
          ? `За ${matchedCount} подобранных позиций из ${order.items.length}. Итог может измениться после подбора остальных товаров.`
          : 'Цены появятся после подбора предложений поставщиков. Отсутствие цены не означает нулевую стоимость.'}
      </p>
      {invoiceReady && (
        <>
          <a
            className="button button-primary invoice-button"
            href={`${import.meta.env.BASE_URL}invoice-demo.pdf`}
            download={order.invoice?.filename}
          >
            ↓ Скачать учебный счёт
          </a>
          <p className="invoice-note">
            № {order.invoice?.number} · Включены только 9 подобранных позиций. Не для реальных
            платежей.
          </p>
        </>
      )}
      <div className="payment-status">
        <span>Статус оплаты</span>
        <strong>Не оплачено</strong>
      </div>
    </section>
  )
}
