import type { OrderItem } from '@/entities/order'
import { ChevronDown } from 'lucide-react'
import { compactProductName } from '../lib/compactProductName'

export function OrderItemName({ item }: { item: OrderItem }) {
  const clientName = compactProductName(item.clientName)
  const supplierName = item.supplierName && compactProductName(item.supplierName)
  const hasFullNames = clientName !== item.clientName || supplierName !== item.supplierName

  const summary = (
    <>
      <strong>{clientName}</strong>
      {supplierName ? (
        <span>Подобрали: {supplierName}</span>
      ) : (
        <span className="pending-text">Пока подбираем вариант</span>
      )}
    </>
  )

  return (
    <td className="item-name">
      {hasFullNames ? (
        <details className="item-name-details">
          <summary title="Полные названия товаров">
            {summary}
            <ChevronDown
              className="item-name-chevron"
              size={22}
              strokeWidth={2.25}
              aria-hidden="true"
            />
          </summary>
          <dl className="item-name-full">
            <dt>В заявке</dt>
            <dd>{item.clientName}</dd>
            {item.supplierName && (
              <>
                <dt>Подобранный вариант</dt>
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
