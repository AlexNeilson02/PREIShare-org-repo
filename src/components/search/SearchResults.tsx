import { SavePropertyButton } from '../listings/SavePropertyButton'

export type SearchHit = {
  id: string
  title: string
  description: string
  similarity: number
}

export function SearchResults({ results }: { results: SearchHit[] }) {
  return (
    <ul className="mt-6 list-none space-y-4 p-0">
      {results.map((hit) => (
        <li
          key={hit.id}
          className="rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] p-4"
        >
          <strong className="block text-[var(--sea-ink)]">{hit.title}</strong>
          <p className="mt-1 mb-0 text-sm text-[var(--sea-ink-soft)]">
            {hit.description.slice(0, 160)}
            {hit.description.length > 160 ? '…' : ''}
          </p>
          <p className="mt-2 mb-0 text-sm font-semibold text-[var(--lagoon-deep)]">
            Similarity:{' '}
            {typeof hit.similarity === 'number'
              ? hit.similarity.toFixed(3)
              : '—'}
          </p>
          <div className="mt-4">
            <SavePropertyButton propertyId={hit.id} initiallySaved={false} />
          </div>
        </li>
      ))}
    </ul>
  )
}
