const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

export function errorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Произошла неизвестная ошибка. Попробуйте ещё раз.'
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${apiBase}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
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
