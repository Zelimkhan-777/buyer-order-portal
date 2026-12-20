import type { CatalogProduct } from '../features/catalog/catalogModel'
import { apiRequest } from './client'

export async function fetchCatalog(signal?: AbortSignal): Promise<CatalogProduct[]> {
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
