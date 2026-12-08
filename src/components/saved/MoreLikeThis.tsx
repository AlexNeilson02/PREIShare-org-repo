import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import { searchPropertiesByText } from '../../lib/property-search'
import type { SavedProperty } from '../../types/saved-property'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SimilarListing[]> => {
    const propertyId =
      typeof data === 'object' &&
      data !== null &&
      'propertyId' in data &&
      typeof (data as { propertyId?: unknown }).propertyId === 'string'
        ? (data as { propertyId: string }).propertyId.trim()
        : ''
    if (!propertyId) return []

    const matches = await searchPropertiesByText(propertyId, MAX_SIMILAR + 2)
    return matches
      .filter((row) => row.id !== propertyId)
      .slice(0, MAX_SIMILAR)
      .map((row) => ({ id: row.id, title: row.title }))
  })

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!propertyId) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }

      try {
        const others = await loadSimilarListings({ data: { propertyId } })
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    setStatus('loading')
    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId])

  if (status === 'loading') {
    return (
      <p className="m-0 text-sm text-[var(--sea-ink-soft)]">
        Looking for similar listings…
      </p>
    )
  }

  if (status === 'error') {
    return (
      <p className="m-0 text-sm text-[var(--palm)]">
        Similar listings could not be loaded. Try again later.
      </p>
    )
  }

  if (items.length === 0) {
    return (
      <p className="m-0 text-sm text-[var(--sea-ink-soft)]">
        No similar listings yet.
      </p>
    )
  }

  return (
    <section>
      <h2 className="m-0 text-lg font-semibold tracking-tight text-[var(--sea-ink)]">
        More like this
      </h2>
      <ul className="mt-3 list-none space-y-2 p-0">
        {items.map((item) => (
          <li key={item.id} className="text-sm text-[var(--sea-ink)]">
            {item.title}
          </li>
        ))}
      </ul>
    </section>
  )
}
