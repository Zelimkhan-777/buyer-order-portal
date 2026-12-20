import { apiRequest } from '@/shared/api'
import type { CatalogProduct } from '../model/catalogModel'
import demoCatalog from '../model/demo-catalog.json'

export async function fetchCatalog(signal?: AbortSignal): Promise<CatalogProduct[]> {
  if (import.meta.env.VITE_DEMO_STORAGE === 'local') {
    return demoCatalog
  }
  const data = await apiRequest<unknown>('/catalog', { signal })
  if (
    !Array.isArray(data) ||
    !data.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'number' &&
        typeof item.name === 'string' &&
        typeof item.unit === 'string',
    )
  ) {
    throw new Error('Сервер вернул некорректный каталог.')
  }
  return data as CatalogProduct[]
}
