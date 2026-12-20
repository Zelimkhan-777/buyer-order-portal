import { useMemo, useState } from 'react'
import { catalog } from '../data/orders'

interface CatalogProps {
  onSubmit: (items: { catalogId: number; quantity: number }[]) => void
  onCancel: () => void
}

const categoryOf = (id: number) =>
  [1, 2, 8].includes(id) ? 'Трубы' : id === 9 ? 'Клапаны' : 'Фитинги'
const categories = ['Все товары', 'Трубы', 'Фитинги', 'Клапаны']

export function Catalog({ onSubmit, onCancel }: CatalogProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все товары')
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const selected = useMemo(() => catalog.filter((item) => quantities[item.id] > 0), [quantities])
  const filtered = catalog.filter(
    (item) =>
      (category === 'Все товары' || categoryOf(item.id) === category) &&
      item.name.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim()),
  )

  function changeQuantity(id: number, next: number) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(0, Math.min(999, Number.isFinite(next) ? next : 0)),
    }))
  }

  function submit() {
    if (!selected.length) return
    onSubmit(selected.map(({ id }) => ({ catalogId: id, quantity: quantities[id] })))
  }

  return (
    <div className="catalog-page">
      <button className="back-link" type="button" onClick={onCancel}>
        ← К моим заявкам
      </button>
      <div className="page-heading">
        <div>
          <p className="breadcrumb">Кабинет покупателя / Новая заявка</p>
          <h1>Новая заявка</h1>
          <p className="heading-subtitle">
            Выберите товары и количество. После отправки мы подберём предложения поставщиков и
            уточним цены.
          </p>
        </div>
      </div>
      <div className="catalog-layout">
        <section className="catalog-main" aria-label="Каталог товаров">
          <div className="catalog-toolbar card">
            <label className="search-label" htmlFor="catalog-search">
              Поиск по каталогу
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Название или диаметр товара"
              />
            </label>
            <div className="category-tabs" role="group" aria-label="Категория">
              {categories.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={category === name ? 'active' : ''}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="catalog-results">
            <div className="section-title">
              <h2>Товары</h2>
              <span>{filtered.length} позиций</span>
            </div>
            {filtered.length ? (
              <div className="catalog-grid">
                {filtered.map((item) => (
                  <article className="product-card card" key={item.id}>
                    <div className="product-art" aria-hidden="true">
                      <span>
                        {categoryOf(item.id) === 'Трубы'
                          ? '◯'
                          : categoryOf(item.id) === 'Клапаны'
                            ? '◇'
                            : '✳'}
                      </span>
                    </div>
                    <div className="product-info">
                      <span className="product-category">{categoryOf(item.id)}</span>
                      <h3>{item.name}</h3>
                      <p>Цена и срок появятся после подбора поставщика.</p>
                    </div>
                    <div className="product-footer">
                      <span>Ед. изм.: {item.unit}</span>
                      {quantities[item.id] ? (
                        <div className="quantity-control">
                          <button
                            type="button"
                            aria-label={`Уменьшить количество: ${item.name}`}
                            onClick={() => changeQuantity(item.id, quantities[item.id] - 1)}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            max="999"
                            aria-label={`Количество: ${item.name}`}
                            value={quantities[item.id]}
                            onChange={(event) =>
                              changeQuantity(item.id, Number(event.target.value))
                            }
                          />
                          <button
                            type="button"
                            aria-label={`Увеличить количество: ${item.name}`}
                            onClick={() => changeQuantity(item.id, quantities[item.id] + 1)}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          className="button button-outline"
                          type="button"
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          Добавить
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-results card">
                По вашему запросу товаров не найдено. Попробуйте другое название.
              </div>
            )}
          </div>
        </section>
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
                    onClick={() => changeQuantity(item.id, 0)}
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
              onClick={submit}
            >
              Отправить заявку
            </button>
            <small>Демо: заявка сохранится только в этом браузере.</small>
          </div>
        </aside>
      </div>
    </div>
  )
}
