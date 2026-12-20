import { stages, type OrderStage } from '@/entities/order'

interface DemoStageControlProps {
  stage: OrderStage
  onChange: (stage: OrderStage) => void
}

export function DemoStageControl({ stage, onChange }: DemoStageControlProps) {
  return (
    <div className="demo-control card">
      <div>
        <strong>Просмотр состояний</strong>
        <span>Выберите этап, чтобы посмотреть изменения.</span>
      </div>
      <div className="demo-buttons" role="group" aria-label="Состояние заявки">
        {stages.map((entry) => (
          <button
            type="button"
            key={entry.key}
            className={stage === entry.key ? 'active' : ''}
            aria-pressed={stage === entry.key}
            onClick={() => onChange(entry.key)}
          >
            {entry.title}
          </button>
        ))}
      </div>
    </div>
  )
}
