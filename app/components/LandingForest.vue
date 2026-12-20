<script setup lang="ts">
import type { DayKind, ForestDay } from '~/composables/useForest'

/**
 * The landing page's closing landscape (FA-029): a month of study days as the
 * app would plant them, sparse on the left and filling in to the right.
 *
 * Drawn by the real `ForestMark`, so every tree here is a tree the forest
 * actually grows: species from the date, size and green from how far past goal
 * the day went. Hang it inside a `.forest-scene` element for the palette; the
 * caller owns the sky behind it.
 *
 * `xMidYMax slice` keeps the ground pinned to the bottom edge and crops the
 * sides on a narrow screen, so a phone sees the middle of the month.
 */

/** t = goal cleared, s = studied but fell short, . = rest day. */
const PATTERN = 's.st.tsttst.ttt.tstttt.tttttt'

const FIRST_DAY = Date.UTC(2026, 8, 1)
const DAY_MS = 86_400_000
const SPACING = 40
/** The tallest tree (ratio 2.9) tops out near y 100, under the sun. */
const SCALE = 1.7

const marks = computed(() =>
  [...PATTERN]
    .map((symbol, index) => {
      const kind: DayKind = symbol === 't' ? 'tree' : symbol === 's' ? 'seedling' : 'bare'
      const day: ForestDay = {
        localDay: new Date(FIRST_DAY + index * DAY_MS).toISOString().slice(0, 10),
        kind,
        focusSeconds: 0,
        // 1.0 … 2.9, spread so neighbours differ in size and green.
        ratio: kind === 'tree' ? 1 + ((index * 37) % 20) / 10 : 0.6,
        monthStart: false,
        monthName: '',
        sessionCount: 0,
        interruptions: 0,
        topics: []
      }
      return {
        day,
        x: 40 + index * SPACING,
        // Three ground lines give the row some depth instead of a fence.
        groundY: 204 + (index % 3) * 5
      }
    })
    .filter(mark => mark.day.kind !== 'bare')
    // Nearer marks (lower on screen) draw last, so they overlap the ones behind.
    .sort((a, b) => a.groundY - b.groundY)
)
</script>

<template>
  <svg
    viewBox="0 0 1200 240"
    preserveAspectRatio="xMidYMax slice"
    class="block"
    role="img"
    aria-label="A forest of study days: a tree for each day the goal was met, a seedling for each day that came close"
  >
    <circle
      cx="1090"
      cy="52"
      r="30"
      fill="var(--forest-sun)"
      opacity="0.55"
    />
    <circle
      cx="1090"
      cy="52"
      r="46"
      fill="var(--forest-sun)"
      opacity="0.18"
    />

    <path
      d="M0 150 Q300 108 600 140 T1200 128 L1200 240 L0 240 Z"
      fill="var(--forest-hill-far)"
      opacity="0.75"
    />
    <path
      d="M0 178 Q350 148 700 172 T1200 166 L1200 240 L0 240 Z"
      fill="var(--forest-hill-near)"
      opacity="0.6"
    />
    <path
      d="M0 206 Q600 196 1200 208 L1200 240 L0 240 Z"
      fill="var(--forest-ground)"
    />

    <!-- Nothing here hovers: there is no day card behind these, so the marks'
         own pointer cursor is switched off. -->
    <g class="pointer-events-none">
      <ForestMark
        v-for="mark in marks"
        :key="mark.day.localDay"
        :day="mark.day"
        :x="mark.x"
        :ground-y="mark.groundY"
        :scale="SCALE"
      />
    </g>
  </svg>
</template>
