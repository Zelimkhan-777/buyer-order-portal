export function CatalogSkeleton() {
  return (
    <div className="catalog-layout catalog-skeleton" role="status" aria-label="Загружаем каталог">
      <span className="sr-only">Загружаем каталог</span>
      <div className="catalog-grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="product-card card skeleton-product" key={index}>
            <div className="skeleton-art" />
            <div className="skeleton-line skeleton-wide" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-short" />
          </div>
        ))}
      </div>
      <aside className="basket card skeleton-panel" aria-hidden="true">
        <div className="skeleton-line skeleton-wide" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-short" />
      </aside>
    </div>
  )
}
