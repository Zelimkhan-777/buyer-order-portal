import type { CatalogProduct } from './catalogModel'

interface BasketProps {
  selected: CatalogProduct[]
  quantities: Record<number, number>
  onRemove: (id: number) => void
  onSubmit: () => void
}

export function Basket({ selected, quantities, onRemove, onSubmit }: BasketProps) {
  return (
    <aside className="basket card" aria-label="Состав новой заявки">
      <div className="card-title-row">
        <h2>Ваша заявка</h2>
        <span className="count-badge">{selected.length}</span>
      </div>
      {selected.length ? (
        <ul className="basket-list">
          {selected.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <b>
                {quantities[item.id]} {item.unit}
              </b>
              <button
                type="button"
                aria-label={`Удалить ${item.name}`}
                onClick={() => onRemove(item.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="basket-empty">
          <span aria-hidden="true">▤</span>
          <p>Добавьте товары из каталога, чтобы отправить заявку.</p>
        </div>
      )}
      <div className="basket-bottom">
        <p>Цены пока не указаны: мы сообщим их после подбора товаров поставщиков.</p>
        <button
          className="button button-primary"
          type="button"
          disabled={!selected.length}
          onClick={onSubmit}
        >
          Отправить заявку
        </button>
        <small>Демо: заявка сохранится только в этом браузере.</small>
      </div>
    </aside>
  )
}
