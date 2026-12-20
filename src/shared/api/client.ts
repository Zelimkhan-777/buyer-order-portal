const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
const sessionKey = 'buyer-portal-demo-session'
const sessionPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
let memorySession: string | null = null

function demoSession(): string {
  try {
    const saved = window.localStorage.getItem(sessionKey)
    if (saved && sessionPattern.test(saved)) return saved
    const created = crypto.randomUUID()
    window.localStorage.setItem(sessionKey, created)
    return created
  } catch {
    memorySession ??= crypto.randomUUID()
    return memorySession
  }
}

export function errorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Произошла неизвестная ошибка. Попробуйте ещё раз.'
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    const headers = new Headers(options.headers)
    headers.set('X-Demo-Session', demoSession())
    if (options.body && !headers.has('Content-Type'))
      headers.set('Content-Type', 'application/json')
    response = await fetch(`${apiBase}${path}`, {
      ...options,
      headers,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new Error('Нет связи с сервером. Проверьте, запущен ли API, и повторите попытку.')
  }

  if (!response.ok) {
    throw new Error(
      response.status >= 500
        ? `Сервер временно недоступен (${response.status}). Повторите попытку позже.`
        : `Не удалось выполнить запрос (${response.status}). Повторите попытку.`,
    )
  }

  if (response.status === 204) return undefined as T
  try {
    return (await response.json()) as T
  } catch {
    throw new Error('Сервер вернул некорректный ответ. Повторите попытку.')
  }
}
