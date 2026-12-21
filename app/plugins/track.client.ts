/**
 * One `page_view` per route shown (FA-031). The first route is often resolved
 * before this plugin runs, so it is counted after `isReady`, and a repeat of
 * the same path is skipped so that it is not counted twice.
 */
export default defineNuxtPlugin({
  name: 'track',
  dependsOn: ['auth'],
  setup(nuxtApp) {
    const router = nuxtApp.$router as ReturnType<typeof useRouter>
    const { track } = useTrack()
    let last: string | null = null

    function view(path: string) {
      if (path === last) return
      last = path
      track('page_view', { path })
    }

    router.afterEach(to => view(to.path))
    void router.isReady().then(() => view(router.currentRoute.value.path))
  }
})
