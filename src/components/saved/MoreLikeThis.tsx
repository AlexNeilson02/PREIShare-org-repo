import { useEffect, useState } from 'react'
import type { SavedProperty } from '../../types/saved-property'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

function queryFromSaved(saved: SavedProperty): string {
  return [saved.listing.title, saved.listing.description, saved.listing.location]
    .filter((part): part is string => typeof part === 'string' && part.trim().length > 0)
    .map((part) => part.trim())
    .join('\n\n')
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const query = queryFromSaved(saved)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!propertyId || !query) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }

      try {
        // Same server placement as src/routes/search.tsx: the helper
        // searchPropertiesByText in src/lib/property-search.ts cannot run here.
        const res = await fetch('/api/properties/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
        })
        const data = (await res.json()) as {
          error?: string
          results?: SimilarListing[]
        }
        if (!res.ok) {
          throw new Error(data.error || 'Search failed')
        }

        const matches = Array.isArray(data.results) ? data.results : []
        const others = matches
          .filter((row) => row.id !== propertyId)
          .slice(0, MAX_SIMILAR)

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
  }, [propertyId, query])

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
