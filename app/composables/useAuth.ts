import type { User } from '@supabase/supabase-js'

/**
 * Shared auth state. Populated by plugins/auth.ts before the first route
 * renders, so middleware can trust `user` and `ready` synchronously.
 */
export function useAuth() {
  const supabase = useSupabase()
  const user = useState<User | null>('auth:user', () => null)
  const ready = useState<boolean>('auth:ready', () => false)

  const isLoggedIn = computed(() => user.value !== null)

  /**
   * FA-030 — a trial account from `/try`. A real auth user, so RLS and every
   * RPC work unchanged; it just has no email or password yet.
   */
  const isGuest = computed(() => user.value?.is_anonymous === true)

  async function signInWithPassword(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    user.value = data.user
    return data.user
  }

  async function signUp(email: string, password: string, displayName?: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: displayName ? { full_name: displayName } : undefined }
    })
    if (error) throw error
    // With email confirmation on, `session` is null and the user must confirm
    // before a profile row is reachable. Let the caller tell them.
    user.value = data.user
    return { user: data.user, needsConfirmation: data.session === null }
  }

  /** FA-030 — throws when anonymous sign-ins are off in the Supabase dashboard. */
  async function startGuest() {
    const { data, error } = await supabase.auth.signInAnonymously()
    if (error) throw error
    user.value = data.user
    return data.user
  }

  /**
   * FA-030 — turn the guest into a normal account. Same user id, so every topic
   * and session stays. Email first: Supabase refuses a password on an anonymous
   * user that has no email. With "Confirm email" off the email is set at once;
   * with it on, it waits in the inbox and the password step is skipped.
   */
  async function upgradeGuest(email: string, password: string, displayName?: string) {
    const { data, error } = await supabase.auth.updateUser({
      email,
      data: displayName ? { full_name: displayName } : undefined
    })
    if (error) throw error
    if (!data.user.email) {
      user.value = data.user
      return { user: data.user, needsConfirmation: true }
    }
    const res = await supabase.auth.updateUser({ password })
    if (res.error) throw res.error
    user.value = res.data.user
    if (displayName) {
      await supabase.from('profiles').update({ display_name: displayName }).eq('id', res.data.user.id)
    }
    return { user: res.data.user, needsConfirmation: false }
  }

  async function signOut() {
    const wasGuest = isGuest.value
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    user.value = null
    await navigateTo(wasGuest ? '/about' : '/login')
  }

  return { user, ready, isLoggedIn, isGuest, signInWithPassword, signUp, startGuest, upgradeGuest, signOut }
}
