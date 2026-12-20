import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { LoadError } from '../../components/feedback/LoadError'
import type { Order, OrderStage } from '../../types/order'
import { OrderDetails } from './OrderDetails'
import { OrderList } from './OrderList'
import { OrdersSkeleton } from './OrdersSkeleton'
import './OrdersPage.css'

interface OrdersPageProps {
  orders: Order[]
  loading: boolean
  loadError: string | null
  onRetry: () => void
  onDeleteOrder: (id: string) => Promise<boolean>
}

export function OrdersPage({
  orders,
  loading,
  loadError,
  onRetry,
  onDeleteOrder,
}: OrdersPageProps) {
  const [demoStage, setDemoStage] = useState<OrderStage>('invoice')
  const { orderId } = useParams()
  const navigate = useNavigate()
  const selectedOrder = orders.find((order) => order.id === (orderId ?? '853933'))
  async function deleteSelectedOrder() {
    if (selectedOrder && (await onDeleteOrder(selectedOrder.id)))
      navigate('/orders/853933', { replace: true })
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="breadcrumb">Кабинет покупателя / Мои заявки</p>
          <h1>Мои заявки</h1>
          <p className="heading-subtitle">
            Следите за обработкой и находите документы по каждой заявке.
          </p>
        </div>
        <Link className="button button-primary" to="/catalog">
          <span aria-hidden="true">＋</span> Новая заявка
        </Link>
      </div>
      {loading ? (
        <OrdersSkeleton />
      ) : loadError ? (
        <LoadError title="Не удалось загрузить заявки" message={loadError} onRetry={onRetry} />
      ) : !orders.length ? (
        <div className="load-error card">Заявок пока нет. Создайте первую из каталога.</div>
      ) : !selectedOrder ? (
        <Navigate to={`/orders/${orders[0].id}`} replace />
      ) : (
        <div className="layout">
          <OrderList orders={orders} selectedId={selectedOrder.id} />
          <OrderDetails
            order={selectedOrder}
            demoStage={selectedOrder.isUserCreated ? 'received' : demoStage}
            onStageChange={setDemoStage}
            onDelete={selectedOrder.isUserCreated ? deleteSelectedOrder : undefined}
          />
        </div>
      )}
    </>
  )
}
