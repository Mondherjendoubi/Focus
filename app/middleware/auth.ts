/**
 * Gate for everything behind the login. Apply per-page with
 * `definePageMeta({ middleware: 'auth' })`.
 */
export default defineNuxtRouteMiddleware((to) => {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn.value) {
    // FA-029 — signed out at the root is almost always someone new: a shared
    // link, a directory, a search result. A sign-in form tells them nothing,
    // so they get the landing page. Any other guarded route is a bookmark a
    // returning user followed, and still goes straight to sign-in.
    if (to.path === '/') {
      return navigateTo('/about', { replace: true })
    }
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }
})
