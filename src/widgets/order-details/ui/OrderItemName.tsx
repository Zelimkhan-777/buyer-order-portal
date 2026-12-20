import type { OrderItem } from '@/entities/order'
import { compactProductName } from '../lib/compactProductName'

export function OrderItemName({ item }: { item: OrderItem }) {
  const clientName = compactProductName(item.clientName)
  const supplierName = item.supplierName && compactProductName(item.supplierName)
  const hasFullNames = clientName !== item.clientName || supplierName !== item.supplierName

  const summary = (
    <>
      <strong>{clientName}</strong>
      {supplierName ? (
        <span>Товар поставщика: {supplierName}</span>
      ) : (
        <span className="pending-text">Ищем товар у поставщика</span>
      )}
    </>
  )

  return (
    <td className="item-name">
      {hasFullNames ? (
        <details className="item-name-details">
          <summary title="Полные названия товаров">{summary}</summary>
          <dl className="item-name-full">
            <dt>В заявке</dt>
            <dd>{item.clientName}</dd>
            {item.supplierName && (
              <>
                <dt>Товар поставщика</dt>
                <dd>{item.supplierName}</dd>
              </>
            )}
          </dl>
        </details>
      ) : (
        summary
      )}
    </td>
  )
}
