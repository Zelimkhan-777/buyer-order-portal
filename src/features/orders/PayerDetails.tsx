import type { Payer } from '../../types/order'

export function PayerDetails({ payer }: { payer: Payer }) {
  return (
    <section className="payer-card card">
      <p className="eyebrow">Плательщик</p>
      <strong>{payer.name}</strong>
      <dl>
        <div>
          <dt>ИНН</dt>
          <dd>{payer.inn}</dd>
        </div>
        <div>
          <dt>КПП</dt>
          <dd>{payer.kpp}</dd>
        </div>
        <div>
          <dt>Адрес</dt>
          <dd>{payer.address}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{payer.email}</dd>
        </div>
      </dl>
      <p className="training-note">Учебные реквизиты. Не для реальных платежей.</p>
    </section>
  )
}
