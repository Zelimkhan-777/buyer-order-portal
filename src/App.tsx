import { Navigate, Route, Routes, useNavigate } from 'react-router'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { CatalogPage } from './features/catalog/CatalogPage'
import { OrdersPage } from './features/orders/OrdersPage'
import { useOrders } from './hooks/useOrders'

function App() {
  const navigate = useNavigate()
  const { orders, loading, loadError, reload, createOrder, deleteOrder } = useOrders()

  async function submitOrder(items: Parameters<typeof createOrder>[0]) {
    const id = await createOrder(items)
    navigate(`/orders/${id}`)
  }

  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Navigate to="/orders/853933" replace />} />
          <Route
            path="/orders"
            element={
              <OrdersPage
                orders={orders}
                loading={loading}
                loadError={loadError}
                onRetry={reload}
                onDeleteOrder={deleteOrder}
              />
            }
          />
          <Route
            path="/orders/:orderId"
            element={
              <OrdersPage
                orders={orders}
                loading={loading}
                loadError={loadError}
                onRetry={reload}
                onDeleteOrder={deleteOrder}
              />
            }
          />
          <Route path="/catalog" element={<CatalogPage onSubmit={submitOrder} />} />
          <Route path="*" element={<Navigate to="/orders/853933" replace />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
