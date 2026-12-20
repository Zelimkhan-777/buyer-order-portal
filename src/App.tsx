import { useMemo, useState } from 'react'
import { Catalog } from './components/Catalog'
import { OrderDetails } from './components/OrderDetails'
import { seedOrder } from './data/orders'
import { readOrders, writeOrders } from './lib/storage'
import type { Order, OrderStage } from './types/order'
import './App.css'

type View = 'orders' | 'catalog'

function App() {
  const [createdOrders, setCreatedOrders] = useState<Order[]>(readOrders)
  const [selectedId, setSelectedId] = useState<string>(seedOrder.id)
  const [view, setView] = useState<View>('orders')
  const [demoStage, setDemoStage] = useState<OrderStage>('invoice')

  const orders = useMemo(() => [seedOrder, ...createdOrders], [createdOrders])
  const selectedOrder = orders.find((order) => order.id === selectedId) ?? seedOrder

  function createOrder(items: { catalogId: number; quantity: number }[]) {
    const now = new Date()
    const order: Order = {
      id: `NEW-${now.getTime().toString().slice(-8)}`,
      createdAt: now.toISOString(),
      payer: seedOrder.payer,
      items: items.map(({ catalogId, quantity }) => {
        const source = seedOrder.items.find((item) => item.id === catalogId)
        if (!source) throw new Error('Позиция каталога не найдена')
        return {
          ...source,
          quantity,
          supplierName: null,
          supplierSku: null,
          unitPriceKopecks: null,
          lineTotalKopecks: null,
          shippingEta: null,
          status: 'pending' as const,
        }
      }),
      invoice: null,
      paymentStatus: 'unpaid',
      isCreatedLocally: true,
    }
    const next = [order, ...createdOrders]
    setCreatedOrders(next)
    writeOrders(next)
    setSelectedId(order.id)
    setView('orders')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              setView('orders')
            }}
            aria-label="Снабжение — мои заявки"
          >
            снаб<span>жение.</span>
          </a>
          <nav aria-label="Основная навигация" className="main-nav">
            <button
              type="button"
              className={view === 'orders' ? 'nav-active' : ''}
              onClick={() => setView('orders')}
            >
              Мои заявки
            </button>
            <button
              type="button"
              className={view === 'catalog' ? 'nav-active' : ''}
              onClick={() => setView('catalog')}
            >
              Каталог
            </button>
          </nav>
          <div className="account">
            <span className="account-name">ООО Учебный покупатель</span>
            <span className="avatar" aria-hidden="true">
              УП
            </span>
          </div>
        </div>
      </header>

      <main className="page-container">
        {view === 'catalog' ? (
          <Catalog onSubmit={createOrder} onCancel={() => setView('orders')} />
        ) : (
          <>
            <div className="page-heading">
              <div>
                <p className="breadcrumb">Кабинет покупателя / Мои заявки</p>
                <h1>Мои заявки</h1>
                <p className="heading-subtitle">
                  Следите за обработкой и находите документы по каждой заявке.
                </p>
              </div>
              <button
                className="button button-primary"
                type="button"
                onClick={() => setView('catalog')}
              >
                <span aria-hidden="true">＋</span> Новая заявка
              </button>
            </div>
            <div className="layout">
              <aside className="order-list card" aria-label="Список заявок">
                <div className="card-title-row">
                  <h2>Заявки</h2>
                  <span className="count-badge">{orders.length}</span>
                </div>
                <div className="order-list-items">
                  {orders.map((order) => (
                    <button
                      key={order.id}
                      type="button"
                      className={`order-list-item ${selectedOrder.id === order.id ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedId(order.id)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                    >
                      <span className="order-list-number">№ {order.id}</span>
                      <span className="order-list-status">
                        {order.isCreatedLocally ? 'Получена · ждёт обработки' : 'Подбираем товары'}
                      </span>
                      <span className="order-list-meta">{order.items.length} позиций</span>
                    </button>
                  ))}
                </div>
                <p className="order-list-footnote">
                  Новые заявки сохраняются в этом браузере для демонстрации сценария.
                </p>
              </aside>
              <OrderDetails
                order={selectedOrder}
                demoStage={selectedOrder.isCreatedLocally ? 'received' : demoStage}
                onStageChange={setDemoStage}
              />
            </div>
          </>
        )}
      </main>
      <footer className="site-footer">
        <span>снабжение. · Демонстрационный кабинет</span>
        <span>Все реквизиты и документы учебные</span>
      </footer>
    </div>
  )
}

export default App
