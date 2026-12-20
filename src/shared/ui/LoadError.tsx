interface LoadErrorProps {
  title: string
  message: string
  onRetry: () => void
}

export function LoadError({ title, message, onRetry }: LoadErrorProps) {
  return (
    <div className="load-error card" role="alert">
      <h2>{title}</h2>
      <p>{message}</p>
      <button className="button button-outline" type="button" onClick={() => onRetry()}>
        Повторить
      </button>
    </div>
  )
}
