<script setup lang="ts">
/**
 * FA-030 — shown in the app shell while the user is a guest from `/try`.
 * One line and one button: the trial is the point, the account is the offer.
 */
const { isGuest } = useAuth()
</script>

<template>
  <div
    v-if="isGuest"
    class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-default bg-elevated px-4 py-2 sm:px-6"
  >
    <p class="text-sm text-toned">
      You're trying tutorex as a guest. Make a free account to keep your sessions.
    </p>
    <UButton
      to="/signup"
      size="sm"
      icon="i-lucide-save"
    >
      Save my progress
    </UButton>
  </div>
</template>
