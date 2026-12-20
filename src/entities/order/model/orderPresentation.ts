import type { Order, OrderItem, OrderStage } from './types'

export const stages: { key: OrderStage; title: string; caption: string }[] = [
  { key: 'received', title: 'Получена', caption: 'Заявка зарегистрирована' },
  { key: 'matching', title: 'Подбор товаров', caption: 'Ищем предложения' },
  { key: 'partial', title: 'Частичное предложение', caption: 'Часть позиций оценена' },
  { key: 'invoice', title: 'Счёт доступен', caption: 'Подбор продолжается' },
]

function itemForStage(item: OrderItem, stage: OrderStage, isLocal: boolean): OrderItem {
  if (isLocal || stage === 'received' || (stage === 'matching' && item.id > 5)) {
    return {
      ...item,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending',
    }
  }
  return item
}

export function getOrderPresentation(order: Order, stage: OrderStage) {
  const items = order.items.map((item) => itemForStage(item, stage, order.isUserCreated))
  const matchedCount = items.filter((item) => item.status === 'matched').length
  const amount = items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
  const currentIndex = stages.findIndex((entry) => entry.key === stage)
  const invoiceReady =
    !order.isUserCreated &&
    stage === 'invoice' &&
    order.invoice?.isTraining === true &&
    order.invoice.url === '/materials/invoice-demo.pdf'
  const heading =
    order.isUserCreated || stage === 'received'
      ? 'Заявка получена'
      : stage === 'matching'
        ? 'Подбираем товары'
        : stage === 'partial'
          ? 'Предложения готовы не для всех товаров'
          : 'Подбираем последнюю позицию'
  const description = order.isUserCreated
    ? 'Мы получили вашу заявку. Далее сотрудники подберут товары поставщиков и подготовят предложение. Сейчас от вас ничего не требуется.'
    : stage === 'received'
      ? 'Заявка зарегистрирована. Подбор товаров начнётся следующим этапом. Сейчас от вас ничего не требуется.'
      : stage === 'matching'
        ? `Предложения найдены для ${matchedCount} из ${items.length} позиций. Остальные товары ещё подбираются.`
        : stage === 'partial'
          ? 'Предложения готовы для 9 из 10 позиций. Мы уточняем цену и срок для тройника DN160/110 45°. Сейчас от вас ничего не требуется.'
          : '9 товаров уже подобраны. Мы уточняем предложение для тройника DN160/110 45°. Сейчас от вас ничего не требуется.'
  return { items, matchedCount, amount, currentIndex, invoiceReady, heading, description }
}
