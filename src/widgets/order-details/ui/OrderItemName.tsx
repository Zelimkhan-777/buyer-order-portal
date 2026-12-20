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
        <span>Подобрано: {supplierName}</span>
      ) : (
        <span className="pending-text">Предложение подбирается</span>
      )}
    </>
  )

  return (
    <td className="item-name">
      {hasFullNames ? (
        <details className="item-name-details">
          <summary title="Полные названия товаров">{summary}</summary>
          <dl className="item-name-full">
            <dt>Запрошено</dt>
            <dd>{item.clientName}</dd>
            {item.supplierName && (
              <>
                <dt>Предложено</dt>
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
