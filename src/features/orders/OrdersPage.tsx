import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import type { Order, OrderStage } from '../../types/order'
import { OrderDetails } from './OrderDetails'
import { OrderList } from './OrderList'
import './OrdersPage.css'

interface OrdersPageProps {
  orders: Order[]
}

export function OrdersPage({ orders }: OrdersPageProps) {
  const [demoStage, setDemoStage] = useState<OrderStage>('invoice')
  const { orderId } = useParams()
  const selectedOrder = orders.find((order) => order.id === (orderId ?? '853933'))
  if (!selectedOrder) return <Navigate to="/orders/853933" replace />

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
      <div className="layout">
        <OrderList orders={orders} selectedId={selectedOrder.id} />
        <OrderDetails
          order={selectedOrder}
          demoStage={selectedOrder.isCreatedLocally ? 'received' : demoStage}
          onStageChange={setDemoStage}
        />
      </div>
    </>
  )
}
