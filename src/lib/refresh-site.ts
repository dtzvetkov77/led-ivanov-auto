// Client-side: purge the cached public pages after an admin save done directly through Supabase.
// Never throws: a failed purge only delays the update until the cache window expires.
export async function refreshSite() {
  try {
    await fetch('/api/admin/revalidate', { method: 'POST' })
  } catch {
    // ignore
  }
}
