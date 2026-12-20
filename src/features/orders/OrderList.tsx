import type { Order } from '../../types/order'
import { Link } from 'react-router'

interface OrderListProps {
  orders: Order[]
  selectedId: string
}

export function OrderList({ orders, selectedId }: OrderListProps) {
  return (
    <aside className="order-list card" aria-label="Список заявок">
      <div className="card-title-row">
        <h2>Заявки</h2>
        <span className="count-badge">{orders.length}</span>
      </div>
      <div className="order-list-items">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className={`order-list-item ${selectedId === order.id ? 'selected' : ''}`}
          >
            <span className="order-list-number">№ {order.id}</span>
            <span className="order-list-status">
              {order.isCreatedLocally ? 'Получена · ждёт обработки' : 'Подбираем товары'}
            </span>
            <span className="order-list-meta">{order.items.length} позиций</span>
          </Link>
        ))}
      </div>
      <p className="order-list-footnote">
        Новые заявки сохраняются в этом браузере для демонстрации сценария.
      </p>
    </aside>
  )
}
