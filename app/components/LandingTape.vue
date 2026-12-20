<script setup lang="ts">
/**
 * The landing hero's picture (FA-029): one example study session drawn as a
 * tape, focus stretches in primary and pauses striped, with the totals that
 * tutorex would report for it underneath.
 *
 * Example data, and labelled as such. The segments are chosen so the totals
 * are exactly what the app would compute: 130 min on the clock, 82 focused,
 * 48 paused across 4 pauses.
 */
interface Segment {
  kind: 'focus' | 'pause'
  minutes: number
}

const SEGMENTS: ReadonlyArray<Segment> = [
  { kind: 'focus', minutes: 24 },
  { kind: 'pause', minutes: 6 },
  { kind: 'focus', minutes: 31 },
  { kind: 'pause', minutes: 3 },
  { kind: 'focus', minutes: 9 },
  { kind: 'pause', minutes: 22 },
  { kind: 'focus', minutes: 18 },
  { kind: 'pause', minutes: 17 }
]

/** 14:00, so the hour ticks fall at 0, 60 and 120 minutes in. */
const START_HOUR = 14

const total = SEGMENTS.reduce((sum, s) => sum + s.minutes, 0)
const focus = SEGMENTS.filter(s => s.kind === 'focus').reduce((sum, s) => sum + s.minutes, 0)
const paused = total - focus
const interruptions = SEGMENTS.filter(s => s.kind === 'pause').length

const segments = SEGMENTS.map((segment, index) => ({
  ...segment,
  key: index,
  width: `${(segment.minutes / total) * 100}%`,
  // Staggered so the tape draws itself left to right, once, on load.
  delay: `${index * 90}ms`
}))

const ticks = [0, 60, 120].map(minute => ({
  minute,
  left: `${(minute / total) * 100}%`,
  label: `${START_HOUR + minute / 60}:00`
}))

const stats = [
  { label: 'On the clock', value: formatDuration(total * 60) },
  { label: 'Focused', value: formatDuration(focus * 60), strong: true },
  { label: 'Paused', value: formatDuration(paused * 60) },
  { label: 'Interruptions', value: String(interruptions) }
]

const summary = `Example session from 14:00: ${formatDuration(total * 60)} on the clock, `
  + `${formatDuration(focus * 60)} focused, ${formatDuration(paused * 60)} paused, `
  + `${interruptions} interruptions.`
</script>

<template>
  <figure class="w-full">
    <div
      role="img"
      :aria-label="summary"
    >
      <div class="relative">
        <div class="flex h-14 w-full overflow-hidden rounded-lg sm:h-16">
          <div
            v-for="segment in segments"
            :key="segment.key"
            class="tape-segment h-full"
            :class="segment.kind === 'focus' ? 'bg-primary' : 'tape-pause'"
            :style="{ width: segment.width, animationDelay: segment.delay }"
          />
        </div>

        <div class="relative mt-2 h-5 text-xs text-muted">
          <span
            v-for="tick in ticks"
            :key="tick.minute"
            class="absolute -translate-x-1/2 first:translate-x-0"
            :style="{ left: tick.left }"
          >{{ tick.label }}</span>
        </div>
      </div>

      <dl class="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
        >
          <dt class="text-sm text-muted">
            {{ stat.label }}
          </dt>
          <dd
            class="mt-0.5 font-display text-2xl tracking-tight"
            :class="stat.strong ? 'font-bold text-primary' : 'font-semibold text-highlighted'"
          >
            {{ stat.value }}
          </dd>
        </div>
      </dl>
    </div>

    <figcaption class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
      <span class="inline-flex items-center gap-2">
        <span class="size-3 rounded-sm bg-primary" />
        Focus
      </span>
      <span class="inline-flex items-center gap-2">
        <span class="tape-pause size-3 rounded-sm" />
        Paused
      </span>
      <span>An example afternoon of revision.</span>
    </figcaption>
  </figure>
</template>

<style scoped>
/* Pauses are time the clock ran but you were not there: hatched, not a colour,
   so they read as absence next to the solid focus stretches. */
.tape-pause {
  background-color: var(--ui-bg-elevated);
  background-image: repeating-linear-gradient(
    135deg,
    var(--ui-border-accented) 0 3px,
    transparent 3px 7px
  );
}

/* The page's one motion: the tape fills in left to right on load. */
@media (prefers-reduced-motion: no-preference) {
  .tape-segment {
    transform-origin: left center;
    animation: tape-fill 420ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
}

@keyframes tape-fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
</style>
