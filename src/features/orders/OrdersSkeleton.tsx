export function OrdersSkeleton() {
  return (
    <div className="layout orders-skeleton" role="status" aria-label="Загружаем заявки">
      <span className="sr-only">Загружаем заявки</span>
      <aside className="card skeleton-list" aria-hidden="true">
        <div className="skeleton-line skeleton-wide" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-short" />
      </aside>
      <div className="skeleton-detail" aria-hidden="true">
        <div className="skeleton-line skeleton-short" />
        <div className="skeleton-line skeleton-title" />
        <div className="card skeleton-panel">
          <div className="skeleton-line skeleton-wide" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-short" />
        </div>
        <div className="card skeleton-panel">
          <div className="skeleton-line skeleton-wide" />
          <div className="skeleton-line" />
          <div className="skeleton-line" />
        </div>
      </div>
    </div>
  )
}
