import { Navigate, Route, Routes, useNavigate } from 'react-router'
import { CatalogPage } from '@/pages/catalog'
import { OrdersPage } from '@/pages/orders'
import { SiteFooter, SiteHeader } from '@/widgets/site-layout'
import { useOrders } from './model/useOrders'

function App() {
  const navigate = useNavigate()
  const { orders, loading, loadError, reload, createOrder, deleteOrder } = useOrders()

  async function submitOrder(items: Parameters<typeof createOrder>[0]) {
    const id = await createOrder(items)
    navigate(`/orders/${id}`)
  }

  const ordersPage = (
    <OrdersPage
      orders={orders}
      loading={loading}
      loadError={loadError}
      onRetry={reload}
      onDeleteOrder={deleteOrder}
    />
  )

  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Navigate to="/orders/853933" replace />} />
          <Route path="/orders" element={ordersPage} />
          <Route path="/orders/:orderId" element={ordersPage} />
          <Route path="/catalog" element={<CatalogPage onSubmit={submitOrder} />} />
          <Route path="*" element={<Navigate to="/orders/853933" replace />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
