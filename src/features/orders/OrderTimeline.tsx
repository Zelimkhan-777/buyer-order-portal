import { stages } from './orderPresentation'

export function OrderTimeline({ currentIndex }: { currentIndex: number }) {
  return (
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
  )
}
