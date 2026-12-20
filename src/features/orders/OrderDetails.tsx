import { useState } from 'react'
import { formatDate } from '../../lib/format'
import type { Order, OrderStage } from '../../types/order'
import { DeleteOrderDialog } from './DeleteOrderDialog'
import { DemoStageControl } from './DemoStageControl'
import { OrderItemsTable } from './OrderItemsTable'
import { OrderStatus } from './OrderStatus'
import { OrderSummary } from './OrderSummary'
import { OrderTimeline } from './OrderTimeline'
import { getOrderPresentation } from './orderPresentation'
import { PayerDetails } from './PayerDetails'
import './OrderDetails.css'

interface OrderDetailsProps {
  order: Order
  demoStage: OrderStage
  onStageChange: (stage: OrderStage) => void
  onDelete?: () => void
}

export function OrderDetails({ order, demoStage, onStageChange, onDelete }: OrderDetailsProps) {
  const [deleteOpen, setDeleteOpen] = useState(false)
  const presentation = getOrderPresentation(order, demoStage)

  return (
    <div className="detail-column">
      <div className="detail-heading">
        <div>
          <p className="eyebrow">
            {order.isCreatedLocally ? 'Новая заявка' : 'Демонстрационная заявка'}
          </p>
          <h2>Заявка № {order.id}</h2>
          <p>
            {order.payer.name}
            {order.createdAt ? ` · ${formatDate(order.createdAt)}` : ''}
          </p>
        </div>
        <div className="detail-actions">
          <span className={`status-pill ${order.isCreatedLocally ? 'status-received' : ''}`}>
            {order.isCreatedLocally ? 'Получена' : 'В работе'}
          </span>
          {onDelete && (
            <button
              className="delete-order-button"
              type="button"
              onClick={() => setDeleteOpen(true)}
            >
              Удалить заявку
            </button>
          )}
        </div>
      </div>
      {!order.isCreatedLocally && <DemoStageControl stage={demoStage} onChange={onStageChange} />}
      <div className="detail-layout">
        <div className="detail-main">
          <OrderStatus
            matchedCount={presentation.matchedCount}
            totalCount={presentation.items.length}
            heading={presentation.heading}
            description={presentation.description}
          />
          <OrderTimeline currentIndex={presentation.currentIndex} />
          <OrderItemsTable items={presentation.items} matchedCount={presentation.matchedCount} />
        </div>
        <aside className="detail-aside">
          <OrderSummary
            order={order}
            matchedCount={presentation.matchedCount}
            amount={presentation.amount}
            invoiceReady={presentation.invoiceReady}
          />
          <PayerDetails payer={order.payer} />
        </aside>
      </div>
      {deleteOpen && (
        <DeleteOrderDialog
          orderId={order.id}
          onCancel={() => setDeleteOpen(false)}
          onConfirm={() => {
            setDeleteOpen(false)
            onDelete?.()
          }}
        />
      )}
    </div>
  )
}
