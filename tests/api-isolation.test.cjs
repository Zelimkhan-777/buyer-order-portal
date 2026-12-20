const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const { randomUUID } = require('node:crypto')
const { mkdirSync, unlinkSync, writeFileSync } = require('node:fs')
const { once } = require('node:events')
const path = require('node:path')
const test = require('node:test')

const root = path.resolve(__dirname, '..')
const work = path.join(root, 'work')

function waitForServer(child) {
  return new Promise((resolve, reject) => {
    let output = ''
    const timeout = setTimeout(() => reject(new Error('API did not start')), 5000)
    child.stdout.on('data', (chunk) => {
      output += chunk.toString()
      const match = output.match(/Demo API: http:\/\/127\.0\.0\.1:(\d+)/)
      if (match) {
        clearTimeout(timeout)
        resolve(`http://127.0.0.1:${match[1]}`)
      }
    })
    child.once('error', reject)
    child.once('exit', (code) => reject(new Error(`API exited early: ${code}`)))
  })
}

async function request(base, route, { method = 'GET', session, body } = {}) {
  const headers = session ? { 'X-Demo-Session': session } : {}
  if (body) headers['Content-Type'] = 'application/json'
  const response = await fetch(`${base}${route}`, {
    method,
    headers,
    body: body && JSON.stringify(body),
  })
  return {
    status: response.status,
    body: response.status === 204 ? null : await response.json().catch(() => null),
  }
}

test('demo API isolates orders and protects the seed', async (context) => {
  mkdirSync(work, { recursive: true })
  const database = path.join(work, `api-test-${randomUUID()}.json`)
  writeFileSync(database, JSON.stringify({ orders: [], catalog: [] }))
  const child = spawn(process.execPath, ['scripts/api-server.cjs'], {
    cwd: root,
    env: { ...process.env, HOST: '127.0.0.1', PORT: '0', DEMO_DB_PATH: database },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  context.after(async () => {
    if (child.exitCode === null) {
      child.kill()
      await once(child, 'exit')
    }
    unlinkSync(database)
  })

  const base = await waitForServer(child)
  const first = randomUUID()
  const second = randomUUID()
  const item = { id: 1, quantity: 2, clientName: '<script>ignored</script>' }

  assert.equal((await request(base, '/orders')).body.length, 1)
  assert.equal((await request(base, '/db')).status, 404)
  assert.equal((await request(base, '/db.json')).status, 404)
  const ordersResponse = await fetch(`${base}/orders`, { headers: { 'X-Demo-Session': first } })
  assert.equal(ordersResponse.headers.get('cache-control'), 'private, no-store')
  const preflight = await fetch(`${base}/orders`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'https://example.test',
      'Access-Control-Request-Method': 'GET',
      'Access-Control-Request-Headers': 'x-demo-session',
    },
  })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), 'https://example.test')
  assert.equal(
    (await request(base, '/orders/853933', { method: 'DELETE', session: first })).status,
    403,
  )
  assert.equal(
    (await request(base, '/orders', { method: 'POST', body: { items: [item] } })).status,
    400,
  )
  assert.equal(
    (
      await request(base, '/orders', {
        method: 'POST',
        session: first,
        body: { items: [{ ...item, quantity: 1.5 }] },
      })
    ).status,
    400,
  )

  const created = await request(base, '/orders', {
    method: 'POST',
    session: first,
    body: { items: [item], payer: { name: 'forged' } },
  })
  assert.equal(created.status, 201)
  assert.match(created.body.id, /^NEW-/)
  assert.equal(created.body.items[0].quantity, 2)
  assert.equal(
    created.body.items[0].clientName,
    'Труба НПВХ для наружной канализации SN4 Ду110, 3 м',
  )
  assert.equal(created.body.payer.name, 'ООО Учебный покупатель')
  assert.equal(created.body.ownerSession, undefined)

  assert.equal((await request(base, '/orders', { session: first })).body.length, 2)
  assert.equal((await request(base, '/orders', { session: second })).body.length, 1)
  assert.equal((await request(base, `/orders/${created.body.id}`, { session: second })).status, 404)
  assert.equal(
    (await request(base, `/orders/${created.body.id}`, { method: 'DELETE', session: second }))
      .status,
    404,
  )
  assert.equal(
    (await request(base, `/orders/${created.body.id}`, { method: 'DELETE', session: first }))
      .status,
    204,
  )
  assert.equal((await request(base, '/orders', { session: first })).body.length, 1)
})
