interface OrderStatusProps {
  matchedCount: number
  totalCount: number
  heading: string
  description: string
}

export function OrderStatus({ matchedCount, totalCount, heading, description }: OrderStatusProps) {
  return (
    <section className="status-card card" aria-labelledby="status-title">
      <div>
        <span className="blue-pill">
          {matchedCount === 0
            ? 'Предложений пока нет'
            : `${matchedCount} из ${totalCount} подобраны`}
        </span>
        <h3 id="status-title">{heading}</h3>
        <p>{description}</p>
      </div>
      <div className="progress-block">
        <strong>
          {matchedCount} из {totalCount}
        </strong>
        <div className="progress-track">
          <div style={{ width: `${totalCount ? (matchedCount / totalCount) * 100 : 0}%` }} />
        </div>
        <small>позиций с предложением</small>
      </div>
    </section>
  )
}
