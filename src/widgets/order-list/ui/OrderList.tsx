import type { Order } from '@/entities/order'
import { Link } from 'react-router'
import './OrderList.css'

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
              {order.isUserCreated ? 'Получена · ждёт обработки' : 'Подбираем товары'}
            </span>
            <span className="order-list-meta">{order.items.length} позиций</span>
          </Link>
        ))}
      </div>
      <p className="order-list-footnote">
        {import.meta.env.VITE_DEMO_STORAGE === 'local'
          ? 'Новые заявки сохраняются в этом браузере.'
          : 'Новые заявки сохраняются на локальном демо-сервере.'}
      </p>
    </aside>
  )
}
