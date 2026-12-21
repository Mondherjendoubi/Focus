<script setup lang="ts">
/**
 * FA-029 — what a signed-out visitor sees at `/`.
 *
 * The auth middleware sends signed-out traffic on the root here. No guard and
 * no data: it has to render for someone with no session at all. A signed-in
 * user can still open it, and gets one button back into the app instead of
 * sign-in and sign-up.
 *
 * `layout: false`, so `app.vue` renders it without the app shell, the same way
 * it renders login and signup.
 */
definePageMeta({ layout: false })

useSeoMeta({ title: 'A study timer that counts real focus' })

const { isLoggedIn, ready } = useAuth()

/** Until auth resolves, show the signed-out buttons: they are the likely case. */
const signedIn = computed(() => ready.value && isLoggedIn.value)

const steps = [
  {
    title: 'Pick what you are studying',
    text: 'Choose a topic and start. Add a plan if you like one: Pomodoro 25/5, 52/17, Deep Work 90, or your own.'
  },
  {
    title: 'Pause when you get pulled away',
    text: 'Phone, snack, someone at the door. Paused time stays out of your focus total, and every pause counts as an interruption.'
  },
  {
    title: 'Hit your goal, plant a tree',
    text: 'Reach your daily goal and a tree is planted in your forest. Come close and you get a seedling instead.'
  }
]

const features = [
  {
    icon: 'i-lucide-tags',
    title: 'Topics and goals',
    text: 'Nest subjects into topics and give each one a daily, weekly or monthly target.'
  },
  {
    icon: 'i-lucide-chart-column',
    title: 'Dashboard',
    text: 'Today\'s focus, your streak, the last 30 days, and the hours you focus best.'
  },
  {
    icon: 'i-lucide-history',
    title: 'History',
    text: 'Every study day laid out as a timeline, with each pause where it happened.'
  },
  {
    icon: 'i-lucide-users',
    title: 'Friends',
    text: 'Add the people you study with and see how their week is going.'
  },
  {
    icon: 'i-lucide-smartphone',
    title: 'Phone and laptop',
    text: 'Runs in the browser. Add it to your home screen and it opens like an app.'
  },
  {
    icon: 'i-lucide-heart',
    title: 'Free',
    text: 'No ads and no card. Make an account and start a session.'
  }
]
</script>

<template>
  <div class="min-h-screen bg-default text-default">
    <header class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
      <NuxtLink
        to="/about"
        aria-label="tutorex"
        class="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <AppLogo />
      </NuxtLink>

      <nav class="flex items-center gap-2">
        <template v-if="signedIn">
          <UButton
            to="/"
            icon="i-lucide-timer"
          >
            Open tutorex
          </UButton>
        </template>
        <template v-else>
          <UButton
            to="/login"
            color="neutral"
            variant="ghost"
          >
            Sign in
          </UButton>
          <UButton to="/try">
            Try it now
          </UButton>
        </template>
      </nav>
    </header>

    <main>
      <!-- Hero: the one question the app answers, and the picture of it. -->
      <section class="mx-auto max-w-6xl px-6 pt-10 pb-20 sm:pt-16 lg:pb-28">
        <!-- Two sentences, two lines: the setup, then the question. -->
        <h1 class="font-display text-[2.6rem] leading-[1.04] font-bold tracking-tight text-balance text-highlighted sm:text-6xl lg:text-7xl">
          <span class="block">Two hours at your desk.</span>
          <span class="block">How much of it was focus?</span>
        </h1>

        <div class="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          <div class="lg:col-span-5">
            <p class="max-w-[38ch] text-lg leading-relaxed text-toned">
              tutorex is a free study timer. It counts the minutes you actually focus,
              keeps your pauses separate, and shows you where your study time really goes.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <UButton
                v-if="signedIn"
                to="/"
                size="xl"
                icon="i-lucide-timer"
              >
                Open tutorex
              </UButton>
              <template v-else>
                <UButton
                  to="/try"
                  size="xl"
                  icon="i-lucide-timer"
                >
                  Try it now
                </UButton>
                <UButton
                  to="/signup"
                  size="xl"
                  color="neutral"
                  variant="outline"
                >
                  Create account
                </UButton>
                <p class="basis-full text-sm text-muted">
                  No sign-up needed to try. Make an account when you want to keep your sessions.
                </p>
              </template>
            </div>
          </div>

          <div class="rounded-2xl border border-default bg-default p-6 shadow-sm sm:p-8 lg:col-span-7">
            <LandingTape />
          </div>
        </div>
      </section>

      <!-- A real sequence, so it is numbered. -->
      <section class="border-t border-default bg-muted">
        <div class="mx-auto max-w-6xl px-6 py-20">
          <h2 class="font-display text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
            How a session works
          </h2>

          <ol class="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
            <li
              v-for="(step, index) in steps"
              :key="step.title"
              class="flex flex-col gap-3"
            >
              <span
                class="font-display text-5xl leading-none font-bold text-primary"
                aria-hidden="true"
              >{{ index + 1 }}</span>
              <h3 class="font-display text-xl font-semibold text-highlighted">
                {{ step.title }}
              </h3>
              <p class="max-w-[34ch] leading-relaxed text-toned">
                {{ step.text }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section class="mx-auto max-w-6xl px-6 py-20">
        <h2 class="font-display text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
          What else is in it
        </h2>

        <dl class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="border-t border-default pt-5"
          >
            <dt class="flex items-center gap-2.5 font-display text-lg font-semibold text-highlighted">
              <UIcon
                :name="feature.icon"
                class="size-5 shrink-0 text-primary"
              />
              {{ feature.title }}
            </dt>
            <dd class="mt-2 max-w-[36ch] leading-relaxed text-toned">
              {{ feature.text }}
            </dd>
          </div>
        </dl>
      </section>

      <!-- The maker's own number, from their own sessions (Aug–Dec 2026). -->
      <section class="mx-auto max-w-6xl px-6 pb-24">
        <figure class="max-w-3xl border-l-4 border-primary pl-6 sm:pl-8">
          <blockquote class="font-display text-2xl leading-snug font-medium text-highlighted sm:text-3xl">
            I built tutorex because my study hours looked great on paper. Once I tracked every
            pause, only about a third of the time on my timer turned out to be real focus.
          </blockquote>
          <figcaption class="mt-4 text-muted">
            The maker of tutorex
          </figcaption>
        </figure>
      </section>

      <!-- The page's one big moment: the forest the app grows. -->
      <section
        class="forest-scene relative overflow-hidden"
        style="background: linear-gradient(180deg, var(--forest-sky-top), var(--forest-sky-bottom) 85%)"
      >
        <div class="mx-auto max-w-6xl px-6 pt-20 sm:pt-24">
          <h2 class="max-w-[18ch] font-display text-4xl leading-[1.05] font-bold tracking-tight text-highlighted sm:text-5xl">
            Grow a forest, one study day at a time.
          </h2>
          <p class="mt-5 max-w-[46ch] text-lg leading-relaxed text-toned">
            Every day you hit your goal plants a tree. By the end of term you can see
            every day you showed up, and how far past your goal you went.
          </p>
          <UButton
            :to="signedIn ? '/' : '/try'"
            size="xl"
            class="mt-8"
          >
            {{ signedIn ? 'Open tutorex' : 'Try it now' }}
          </UButton>
        </div>

        <LandingForest class="mt-6 h-48 w-full sm:h-64 lg:h-72" />
      </section>
    </main>

    <footer class="border-t border-default">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
        <p>© {{ new Date().getFullYear() }} tutorex</p>
        <div
          v-if="!signedIn"
          class="flex gap-5"
        >
          <ULink
            to="/login"
            class="hover:text-highlighted"
          >
            Sign in
          </ULink>
          <ULink
            to="/signup"
            class="hover:text-highlighted"
          >
            Create an account
          </ULink>
        </div>
      </div>
    </footer>
  </div>
</template>
