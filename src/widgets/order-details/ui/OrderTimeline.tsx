import { ClipboardCheck, ListChecks, ReceiptText, Search, type LucideIcon } from 'lucide-react'
import { stages, type OrderStage } from '@/entities/order'

const stageIcons: Record<OrderStage, LucideIcon> = {
  received: ClipboardCheck,
  matching: Search,
  partial: ListChecks,
  invoice: ReceiptText,
}

export function OrderTimeline({ currentIndex }: { currentIndex: number }) {
  return (
    <section className="steps-card card" aria-label="Этапы обработки заявки">
      {stages.map((stage, index) => {
        const Icon = stageIcons[stage.key]
        return (
          <div
            key={stage.key}
            className={`step ${index < currentIndex ? 'done' : ''} ${index === currentIndex ? 'current' : ''}`}
            aria-current={index === currentIndex ? 'step' : undefined}
          >
            <span className="step-marker" aria-hidden="true">
              <Icon size={24} strokeWidth={2} />
            </span>
            <b>{stage.title}</b>
            <small>{stage.caption}</small>
          </div>
        )
      })}
    </section>
  )
}
