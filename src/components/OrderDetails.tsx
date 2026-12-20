import { formatDate, formatRubles } from '../lib/format'
import type { Order, OrderItem, OrderStage } from '../types/order'

interface OrderDetailsProps {
  order: Order
  demoStage: OrderStage
  onStageChange: (stage: OrderStage) => void
}

const stages: { key: OrderStage; title: string; caption: string }[] = [
  { key: 'received', title: 'Получена', caption: 'Заявка зарегистрирована' },
  { key: 'matching', title: 'Подбор товаров', caption: 'Ищем предложения' },
  { key: 'partial', title: 'Частичное предложение', caption: 'Часть позиций оценена' },
  { key: 'invoice', title: 'Счёт доступен', caption: 'Подбор продолжается' },
]

function itemForStage(item: OrderItem, stage: OrderStage, isLocal: boolean): OrderItem {
  if (isLocal || stage === 'received' || (stage === 'matching' && item.id > 5))
    return {
      ...item,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending',
    }
  return item
}

export function OrderDetails({ order, demoStage, onStageChange }: OrderDetailsProps) {
  const items = order.items.map((item) => itemForStage(item, demoStage, order.isCreatedLocally))
  const matchedCount = items.filter((item) => item.status === 'matched').length
  const amount = items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
  const currentIndex = stages.findIndex((stage) => stage.key === demoStage)
  const invoiceReady = !order.isCreatedLocally && demoStage === 'invoice'
  const statusHeading =
    order.isCreatedLocally || demoStage === 'received'
      ? 'Заявка получена'
      : demoStage === 'matching'
        ? 'Подбираем товары'
        : demoStage === 'partial'
          ? 'Предложения готовы не для всех товаров'
          : 'Подбираем последнюю позицию'
  const statusText = order.isCreatedLocally
    ? 'Мы получили вашу заявку. Далее сотрудники подберут товары поставщиков и подготовят предложение. Сейчас от вас ничего не требуется.'
    : demoStage === 'received'
      ? 'Заявка зарегистрирована. Подбор товаров начнётся следующим этапом. Сейчас от вас ничего не требуется.'
      : demoStage === 'matching'
        ? `Предложения найдены для ${matchedCount} из ${items.length} позиций. Остальные товары ещё подбираются.`
        : demoStage === 'partial'
          ? 'Предложения готовы для 9 из 10 позиций. Мы уточняем цену и срок для тройника DN160/110 45°. Сейчас от вас ничего не требуется.'
          : '9 товаров уже подобраны. Мы уточняем предложение для тройника DN160/110 45°. Сейчас от вас ничего не требуется.'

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
        <span className={`status-pill ${order.isCreatedLocally ? 'status-received' : ''}`}>
          {order.isCreatedLocally ? 'Получена' : 'В работе'}
        </span>
      </div>
      {!order.isCreatedLocally && (
        <div className="demo-control card">
          <div>
            <strong>Просмотр состояний</strong>
            <span>Переключите этап, чтобы увидеть, как меняется кабинет покупателя.</span>
          </div>
          <div className="demo-buttons">
            {stages.map((stage) => (
              <button
                type="button"
                key={stage.key}
                className={demoStage === stage.key ? 'active' : ''}
                onClick={() => onStageChange(stage.key)}
              >
                {stage.title}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="detail-layout">
        <div className="detail-main">
          <section className="status-card card" aria-labelledby="status-title">
            <div>
              <span className="blue-pill">
                {matchedCount === 0
                  ? 'Ожидает подбора'
                  : `${matchedCount} из ${items.length} подобраны`}
              </span>
              <h3 id="status-title">{statusHeading}</h3>
              <p>{statusText}</p>
            </div>
            <div className="progress-block">
              <strong>
                {matchedCount} из {items.length}
              </strong>
              <div className="progress-track">
                <div
                  style={{ width: `${items.length ? (matchedCount / items.length) * 100 : 0}%` }}
                />
              </div>
              <small>позиций с предложением</small>
            </div>
          </section>
          <section className="steps-card card" aria-label="Этапы обработки заявки">
            {stages.map((stage, index) => (
              <div
                key={stage.key}
                className={`step ${index < currentIndex ? 'done' : ''} ${index === currentIndex ? 'current' : ''}`}
              >
                <span className="step-marker" />
                <b>{stage.title}</b>
                <small>{stage.caption}</small>
              </div>
            ))}
          </section>
          <section className="items-card card">
            <div className="card-title-row">
              <div>
                <h3>Товары в заявке</h3>
                <p>Ваш запрос и подобранное предложение показаны вместе.</p>
              </div>
              <span className="items-count">
                {items.length} позиций · {matchedCount} подобраны
              </span>
            </div>
            <div className="table-scroll">
              <table className="items-table">
                <thead>
                  <tr>
                    <th>№</th>
                    <th>Запрошено → подобрано</th>
                    <th>Кол-во</th>
                    <th>Цена</th>
                    <th>Сумма и отгрузка</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={item.id}>
                      <td className="row-index">{String(index + 1).padStart(2, '0')}</td>
                      <td className="item-name">
                        <strong>{item.clientName}</strong>
                        {item.supplierName ? (
                          <span>Предложение: {item.supplierName}</span>
                        ) : (
                          <span className="pending-text">Предложение подбирается</span>
                        )}
                      </td>
                      <td className="number-cell">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="number-cell">
                        {item.unitPriceKopecks == null ? (
                          <span className="dash" aria-label="Цена пока неизвестна">
                            —
                          </span>
                        ) : (
                          formatRubles(item.unitPriceKopecks)
                        )}
                      </td>
                      <td className="total-cell">
                        {item.lineTotalKopecks == null ? (
                          <strong className="pending-text">Ожидает подбора</strong>
                        ) : (
                          <strong>{formatRubles(item.lineTotalKopecks)}</strong>
                        )}
                        <span>{item.shippingEta ?? 'Срок уточняется'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
        <aside className="detail-aside">
          <section className="summary-card card">
            <p className="eyebrow">{matchedCount ? 'Предварительный итог' : 'Стоимость заявки'}</p>
            <div className="summary-amount">
              {matchedCount ? formatRubles(amount) : 'Уточняется'}
            </div>
            <p className="summary-copy">
              {matchedCount
                ? `За ${matchedCount} подобранных позиций из ${items.length}. Итог может измениться после подбора остальных товаров.`
                : 'Цены появятся после подбора предложений поставщиков. Отсутствие цены не означает нулевую стоимость.'}
            </p>
            {invoiceReady && (
              <>
                <a
                  className="button button-primary invoice-button"
                  href={`${import.meta.env.BASE_URL}invoice-demo.pdf`}
                  download={order.invoice?.filename}
                >
                  ↓ Скачать учебный счёт
                </a>
                <p className="invoice-note">
                  № {order.invoice?.number} · Включены только 9 подобранных позиций. Не для реальных
                  платежей.
                </p>
              </>
            )}
            <div className="payment-status">
              <span>Статус оплаты</span>
              <strong>Не оплачено</strong>
            </div>
          </section>
          <section className="payer-card card">
            <p className="eyebrow">Плательщик</p>
            <strong>{order.payer.name}</strong>
            <dl>
              <div>
                <dt>ИНН</dt>
                <dd>{order.payer.inn}</dd>
              </div>
              <div>
                <dt>КПП</dt>
                <dd>{order.payer.kpp}</dd>
              </div>
              <div>
                <dt>Адрес</dt>
                <dd>{order.payer.address}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{order.payer.email}</dd>
              </div>
            </dl>
            <p className="training-note">Учебные реквизиты. Не для реальных платежей.</p>
          </section>
        </aside>
      </div>
    </div>
  )
}
