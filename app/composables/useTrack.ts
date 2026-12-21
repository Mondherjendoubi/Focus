/**
 * Anonymous visit and funnel counts (FA-031). See `Schema/06_events.sql`.
 *
 * Fire-and-forget: a failed insert is dropped on purpose. Counting visits must
 * never cost a visitor an error toast or a slower page.
 */
export type TrackEvent = 'page_view' | 'guest_start' | 'guest_fail' | 'timer_start' | 'signup' | 'guest_saved'

/** Where this visit came from: `utm_source`, else the referrer's host. Sent once per load. */
function visitSource(): string | null {
  try {
    const utm = new URLSearchParams(window.location.search).get('utm_source')
    if (utm) return utm.slice(0, 100)
    if (!document.referrer) return null
    const host = new URL(document.referrer).host
    return host === window.location.host ? null : host.slice(0, 100)
  } catch {
    return null
  }
}

export function useTrack() {
  const supabase = useSupabase()
  const { user } = useAuth()
  const sourceSent = useState<boolean>('track:sourceSent', () => false)

  function track(name: TrackEvent, opts: { path?: string } = {}) {
    if (import.meta.server) return
    let source: string | null = null
    if (!sourceSent.value) {
      source = visitSource()
      sourceSent.value = true
    }
    const row = {
      name,
      path: (opts.path ?? window.location.pathname).slice(0, 200),
      source,
      is_guest: user.value?.is_anonymous === true
    }
    void supabase.from('events').insert(row).then(() => {}, () => {})
  }

  return { track }
}
