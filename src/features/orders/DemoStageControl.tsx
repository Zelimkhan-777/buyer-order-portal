import type { OrderStage } from '../../types/order'
import { stages } from './orderPresentation'

interface DemoStageControlProps {
  stage: OrderStage
  onChange: (stage: OrderStage) => void
}

export function DemoStageControl({ stage, onChange }: DemoStageControlProps) {
  return (
    <div className="demo-control card">
      <div>
        <strong>Просмотр состояний</strong>
        <span>Переключите этап, чтобы увидеть, как меняется кабинет покупателя.</span>
      </div>
      <div className="demo-buttons">
        {stages.map((entry) => (
          <button
            type="button"
            key={entry.key}
            className={stage === entry.key ? 'active' : ''}
            onClick={() => onChange(entry.key)}
          >
            {entry.title}
          </button>
        ))}
      </div>
    </div>
  )
}
