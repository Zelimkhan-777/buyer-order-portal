import { useCallback, useEffect, useState } from 'react'
import { fetchCatalog } from '../api/catalog'
import { errorMessage } from '../api/client'
import type { CatalogProduct } from '../features/catalog/catalogModel'

export function useCatalog() {
  const [catalog, setCatalog] = useState<CatalogProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async (signal?: AbortSignal) => {
    setLoading(true)
    setError(null)
    try {
      setCatalog(await fetchCatalog(signal))
    } catch (cause) {
      if (cause instanceof DOMException && cause.name === 'AbortError') return
      setError(errorMessage(cause))
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchCatalog(controller.signal)
      .then((data) => {
        setCatalog(data)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        setError(errorMessage(cause))
        setLoading(false)
      })
    return () => controller.abort()
  }, [])

  return { catalog, loading, error, reload }
}
