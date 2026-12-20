import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const database = new URL('db.json', root)

if (!existsSync(database) || process.argv.includes('--reset')) {
  const raw = JSON.parse(
    readFileSync(new URL('src/entities/order/model/seed-order.json', root), 'utf8'),
  )
  const order = {
    id: raw.number,
    payer: raw.payer,
    items: raw.items,
    invoice: raw.invoice,
    paymentStatus: raw.paymentStatus,
    isUserCreated: false,
  }
  const catalog = raw.items.map(({ id, clientName, unit }) => ({ id, name: clientName, unit }))
  writeFileSync(database, `${JSON.stringify({ orders: [order], catalog }, null, 2)}\n`)
  process.stdout.write(`Создана учебная база: ${fileURLToPath(database)}\n`)
}
