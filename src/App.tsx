import { Navigate, Route, Routes, useNavigate } from 'react-router'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { CatalogPage } from './features/catalog/CatalogPage'
import { OrdersPage } from './features/orders/OrdersPage'
import { useOrders } from './hooks/useOrders'

function App() {
  const navigate = useNavigate()
  const { orders, createOrder, deleteOrder } = useOrders()

  function submitOrder(items: Parameters<typeof createOrder>[0]) {
    const id = createOrder(items)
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
            element={<OrdersPage orders={orders} onDeleteOrder={deleteOrder} />}
          />
          <Route
            path="/orders/:orderId"
            element={<OrdersPage orders={orders} onDeleteOrder={deleteOrder} />}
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
