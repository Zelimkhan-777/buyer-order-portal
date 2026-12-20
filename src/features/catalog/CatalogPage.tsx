import { useMemo, useReducer, useState } from 'react'
import { Link } from 'react-router'
import { errorMessage } from '../../api/client'
import { LoadError } from '../../components/feedback/LoadError'
import { useCatalog } from '../../hooks/useCatalog'
import type { RequestedItem } from '../../hooks/useOrders'
import { Basket } from './Basket'
import { CatalogFilters } from './CatalogFilters'
import { CatalogSkeleton } from './CatalogSkeleton'
import { basketReducer, categoryOf, type Category } from './catalogModel'
import { ProductCard } from './ProductCard'
import './CatalogPage.css'

interface CatalogPageProps {
  onSubmit: (items: RequestedItem[]) => Promise<void>
}

export function CatalogPage({ onSubmit }: CatalogPageProps) {
  const { catalog, loading, error, reload } = useCatalog()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('Все товары')
  const [quantities, dispatch] = useReducer(basketReducer, {})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const selected = useMemo(
    () => catalog.filter((item) => quantities[item.id] > 0),
    [catalog, quantities],
  )
  const filtered = catalog.filter(
    (item) =>
      (category === 'Все товары' || categoryOf(item.id) === category) &&
      item.name.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim()),
  )

  async function submit() {
    if (!selected.length || submitting) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(selected.map(({ id }) => ({ catalogId: id, quantity: quantities[id] })))
    } catch (cause) {
      setSubmitError(errorMessage(cause))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="catalog-page">
      <Link className="back-link" to="/orders/853933">
        ← К моим заявкам
      </Link>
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
      {loading ? (
        <CatalogSkeleton />
      ) : error ? (
        <LoadError title="Не удалось загрузить каталог" message={error} onRetry={reload} />
      ) : (
        <div className="catalog-layout">
          <section className="catalog-main" aria-label="Каталог товаров">
            <CatalogFilters
              query={query}
              category={category}
              onQueryChange={setQuery}
              onCategoryChange={setCategory}
            />
            <div className="catalog-results">
              <div className="section-title">
                <h2>Товары</h2>
                <span>{filtered.length} позиций</span>
              </div>
              {filtered.length ? (
                <div className="catalog-grid">
                  {filtered.map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      quantity={quantities[item.id] ?? 0}
                      onQuantityChange={(quantity) =>
                        dispatch({ type: 'set', id: item.id, quantity })
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-results card">
                  По вашему запросу товаров не найдено. Попробуйте другое название.
                </div>
              )}
            </div>
          </section>
          <Basket
            selected={selected}
            quantities={quantities}
            onRemove={(id) => dispatch({ type: 'remove', id })}
            onSubmit={submit}
            submitting={submitting}
            submitError={submitError}
          />
        </div>
      )}
    </div>
  )
}
