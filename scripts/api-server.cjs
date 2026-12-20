const { randomUUID } = require('node:crypto')
const { readFileSync } = require('node:fs')
const path = require('node:path')
const jsonServer = require('json-server')

const root = path.resolve(__dirname, '..')
const database = process.env.DEMO_DB_PATH || path.join(root, 'db.json')
const rawOrder = JSON.parse(
  readFileSync(path.join(root, 'src/entities/order/model/seed-order.json'), 'utf8'),
)
const seedOrder = {
  id: rawOrder.number,
  payer: rawOrder.payer,
  items: rawOrder.items,
  invoice: rawOrder.invoice,
  paymentStatus: rawOrder.paymentStatus,
  isUserCreated: false,
}
const sources = new Map(rawOrder.items.map((item) => [item.id, item]))
const sessionPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const server = jsonServer.create()
const router = jsonServer.router(database)
server.use(jsonServer.defaults())
server.use(jsonServer.bodyParser)
server.use((request, response, next) => {
  if (request.path.startsWith('/orders')) response.set('Cache-Control', 'private, no-store')
  next()
})

function demoSession(request) {
  const token = request.get('X-Demo-Session')
  return token && sessionPattern.test(token) ? token : null
}

function storedOrders() {
  return router.db.get('orders').value()
}

function visibleOrder(order) {
  const visible = { ...order }
  delete visible.ownerSession
  return visible
}

function requestedItems(value) {
  if (!Array.isArray(value) || value.length === 0 || value.length > sources.size) return null
  const seen = new Set()
  const items = []
  for (const entry of value) {
    if (!entry || !Number.isSafeInteger(entry.id) || !Number.isSafeInteger(entry.quantity))
      return null
    if (entry.quantity < 1 || entry.quantity > 999 || seen.has(entry.id)) return null
    const source = sources.get(entry.id)
    if (!source) return null
    seen.add(entry.id)
    items.push({
      ...source,
      quantity: entry.quantity,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending',
    })
  }
  return items
}

server.get('/catalog', (_request, response) => {
  response.json(router.db.get('catalog').value())
})

server.get('/orders', (request, response) => {
  const session = demoSession(request)
  const ownOrders = session
    ? storedOrders().filter((order) => order.isUserCreated && order.ownerSession === session)
    : []
  response.json([seedOrder, ...ownOrders.map(visibleOrder)])
})

server.get('/orders/:id', (request, response) => {
  if (request.params.id === seedOrder.id) return response.json(seedOrder)
  const session = demoSession(request)
  const order = storedOrders().find(
    (entry) => entry.id === request.params.id && entry.ownerSession === session && session,
  )
  if (!order) return response.sendStatus(404)
  return response.json(visibleOrder(order))
})

server.post('/orders', (request, response) => {
  const session = demoSession(request)
  if (!session) return response.status(400).json({ error: 'Демо-сессия не указана.' })
  const items = requestedItems(request.body?.items)
  if (!items) return response.status(400).json({ error: 'Некорректные товары или количество.' })
  let id
  do {
    id = `NEW-${randomUUID().slice(0, 8).toUpperCase()}`
  } while (storedOrders().some((order) => order.id === id))
  const order = {
    id,
    createdAt: new Date().toISOString(),
    payer: seedOrder.payer,
    items,
    invoice: null,
    paymentStatus: 'unpaid',
    isUserCreated: true,
    ownerSession: session,
  }
  router.db.get('orders').push(order).write()
  return response.status(201).json(visibleOrder(order))
})

server.delete('/orders/:id', (request, response) => {
  if (request.params.id === seedOrder.id) return response.sendStatus(403)
  const session = demoSession(request)
  const order = storedOrders().find(
    (entry) => entry.id === request.params.id && entry.ownerSession === session && session,
  )
  if (!order) return response.sendStatus(404)
  router.db.get('orders').remove({ id: order.id }).write()
  return response.sendStatus(204)
})

server.all(['/catalog', '/orders', '/orders/:id'], (_request, response) => response.sendStatus(405))
server.all('*', (_request, response) => response.sendStatus(404))

const port = process.env.PORT === undefined ? 3007 : Number(process.env.PORT)
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Некорректный порт API.')
const host = process.env.HOST || '127.0.0.1'
const listener = server.listen(port, host, () => {
  process.stdout.write(`Demo API: http://${host}:${listener.address().port}\n`)
})
