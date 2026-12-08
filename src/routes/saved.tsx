import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { getUser } from '../lib/auth/session'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const user = await getUser()
    if (!user) {
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error(result.error)
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell mx-auto max-w-xl rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Shortlist</p>
        <h1 className="display-title mb-3 text-3xl font-bold text-[var(--sea-ink)]">
          Saved properties
        </h1>
        {saved.length === 0 ? (
          <section>
            <p className="m-0 text-[var(--sea-ink-soft)]">
              You have not saved any properties yet.
            </p>
            <p className="mt-4 mb-0">
              <Link
                to="/search"
                className="font-semibold text-[var(--lagoon-deep)]"
              >
                Search properties
              </Link>
            </p>
          </section>
        ) : (
          <ul className="m-0 list-none space-y-4 p-0">
            {saved.map((item) => (
              <li
                key={item.id}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] p-4"
              >
                <p className="m-0 font-semibold text-[var(--sea-ink)]">
                  {item.listing.title.trim() || `Property ${item.property_id}`}
                </p>
                <div className="mt-4">
                  <MoreLikeThis saved={item} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell mx-auto max-w-xl rounded-2xl p-6 sm:p-8">
        <h1 className="display-title mb-3 text-3xl font-bold text-[var(--sea-ink)]">
          Saved properties
        </h1>
        <p className="m-0 text-sm text-[var(--palm)]">
          We could not load your shortlist. Please try again.
        </p>
      </section>
    </main>
  )
}
