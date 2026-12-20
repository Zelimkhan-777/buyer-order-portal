import { formatRubles } from '../../lib/format'
import type { OrderItem } from '../../types/order'

interface OrderItemsTableProps {
  items: OrderItem[]
  matchedCount: number
}

export function OrderItemsTable({ items, matchedCount }: OrderItemsTableProps) {
  return (
    <section className="items-card card">
      <div className="card-title-row">
        <div>
          <h3>Товары в заявке</h3>
          <p>Ваш запрос и подобранное предложение показаны вместе.</p>
        </div>
        <span className="items-count">
          {items.length} позиций · {matchedCount} подобраны
        </span>
      </div>
      <div className="table-scroll">
        <table className="items-table">
          <thead>
            <tr>
              <th>№</th>
              <th>Запрошено → подобрано</th>
              <th>Кол-во</th>
              <th>Цена</th>
              <th>Сумма и отгрузка</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <OrderItemRow key={item.id} item={item} index={index} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function OrderItemRow({ item, index }: { item: OrderItem; index: number }) {
  return (
    <tr>
      <td className="row-index">{String(index + 1).padStart(2, '0')}</td>
      <td className="item-name">
        <strong>{item.clientName}</strong>
        {item.supplierName ? (
          <span>Предложение: {item.supplierName}</span>
        ) : (
          <span className="pending-text">Предложение подбирается</span>
        )}
      </td>
      <td className="number-cell">
        {item.quantity} {item.unit}
      </td>
      <td className="number-cell">
        {item.unitPriceKopecks == null ? (
          <span className="dash" aria-label="Цена пока неизвестна">
            —
          </span>
        ) : (
          formatRubles(item.unitPriceKopecks)
        )}
      </td>
      <td className="total-cell">
        {item.lineTotalKopecks == null ? (
          <strong className="pending-text">Сумма уточняется</strong>
        ) : (
          <strong>{formatRubles(item.lineTotalKopecks)}</strong>
        )}
        <span>{item.shippingEta ?? 'Срок уточняется'}</span>
      </td>
    </tr>
  )
}
