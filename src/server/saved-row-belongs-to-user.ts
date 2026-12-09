/** Pure ownership check. Does not call the database. RLS remains the lock. */
export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) {
    return false
  }
  return rowUserId === sessionUserId
}
