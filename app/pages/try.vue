<script setup lang="ts">
/**
 * FA-030 — the no-account trial. Signs the visitor in as a guest, gives them a
 * starter topic (the timer cannot start without one) and drops them on the
 * timer. No form.
 */
definePageMeta({ layout: false })

useSeoMeta({ title: 'Try tutorex' })

const { isLoggedIn, startGuest } = useAuth()
const { create } = useTopics()
const { markDone } = useOnboarding()
const { track } = useTrack()

const failed = ref(false)

onMounted(async () => {
  if (isLoggedIn.value) {
    await navigateTo('/', { replace: true })
    return
  }

  try {
    await startGuest()
  } catch {
    track('guest_fail')
    failed.value = true
    return
  }

  try {
    await create({ name: 'Study', color: '#00c16a', icon: null, parent_id: null, description: null })
    // With a topic in place the wizard would not show anyway; this also
    // covers the case where the topic insert failed.
    markDone()
  } catch {
    // No topic: the Focus page shows its own "Add a topic" state. Still usable.
  }

  track('guest_start')
  await navigateTo('/', { replace: true })
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-default">
    <div class="w-full max-w-md flex flex-col items-center gap-6">
      <AppLogo />

      <div
        v-if="!failed"
        class="flex flex-col items-center gap-3 text-center"
        role="status"
      >
        <UIcon
          name="i-lucide-loader-circle"
          class="w-8 h-8 text-primary motion-safe:animate-spin"
        />
        <p class="text-sm text-muted">
          Setting up your timer…
        </p>
      </div>

      <UCard
        v-else
        class="w-full"
        :ui="{ body: 'p-6 sm:p-8' }"
      >
        <div class="flex flex-col gap-4 text-center">
          <h1 class="text-2xl font-display font-semibold tracking-tight text-highlighted">
            Trying without an account isn't available right now
          </h1>
          <p class="text-sm text-muted">
            Create a free account instead. It takes an email and a password, nothing else.
          </p>
          <UButton
            to="/signup"
            block
            icon="i-lucide-user-plus"
          >
            Create account
          </UButton>
          <UButton
            to="/login"
            block
            color="neutral"
            variant="ghost"
          >
            Sign in
          </UButton>
        </div>
      </UCard>
    </div>
  </div>
</template>
