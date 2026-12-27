<script setup lang="ts">
/**
 * Hibi's mark: 日, "day", on a glass square, with the name beside or below it.
 * The same drawing as the landing site and the icon on the Home Screen, in the
 * colours of the chosen palette.
 */
const { size = 'md' } = defineProps<{ size?: 'md' | 'lg' }>()
</script>

<template>
  <span
    class="inline-flex items-center"
    :class="size === 'lg' ? 'flex-col gap-3' : 'flex-row gap-2.5'"
  >
    <svg
      viewBox="5 7 90 90"
      aria-hidden="true"
      class="flex-none"
      :class="size === 'lg' ? 'size-18' : 'size-9'"
    >
      <defs>
        <radialGradient :id="`brand-tile-${size}`" cx=".32" cy=".2" r=".95">
          <stop class="tile-high" />
          <stop class="tile-middle" offset=".45" />
          <stop class="tile-low" offset="1" />
        </radialGradient>
      </defs>
      <path
        d="M33 8H67C85 8 94 17 94 35V69C94 87 85 96 67 96H33C15 96 6 87 6 69V35C6 17 15 8 33 8z"
        :fill="`url(#brand-tile-${size})`"
      />
      <path
        class="tile-sheen"
        d="M12 66C13 84 20 91.5 37 91.5H63C80 91.5 87 84 88 66C84 79 77 84.5 62 84.5H38C23 84.5 16 79 12 66z"
      />
      <rect x="25" y="31" width="51" height="51" rx="16.5" fill="#fff" />
      <path
        class="tile-day"
        d="M40.5 43.5H60.5V69.5H40.5zM40.5 56.5H60.5"
        fill="none"
        stroke-width="6"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      <path
        d="M13.5 45V37C13.5 23 20 15.5 35 15"
        fill="none"
        stroke="#fff"
        stroke-width="4.5"
        stroke-linecap="round"
        opacity=".82"
      />
    </svg>

    <!-- The tracking after the last letter would push the centred word left. -->
    <span
      class="brand-gradient bg-clip-text leading-none font-bold tracking-[0.17em] text-transparent"
      :class="size === 'lg' ? '-mr-[0.17em] text-2xl' : 'text-lg'"
      aria-hidden="true"
      >HIBI</span
    >
    <span class="sr-only">Hibi</span>
  </span>
</template>

<style scoped>
.tile-high {
  stop-color: color-mix(in oklab, var(--color-sea) 72%, #fff);
}
.tile-middle {
  stop-color: color-mix(in oklab, var(--color-sea) 88%, #020817);
}
.tile-low {
  stop-color: color-mix(in oklab, var(--color-sea) 46%, #020817);
}
.tile-sheen {
  fill: color-mix(in oklab, var(--color-sea) 58%, #fff);
  opacity: 0.5;
}
.tile-day {
  stroke: color-mix(in oklab, var(--color-sea) 46%, #020817);
}

/* Palettes are lighter at night; the glass stays deep, so the white shows on it. */
.dark .tile-high {
  stop-color: var(--color-sea);
}
.dark .tile-middle {
  stop-color: color-mix(in oklab, var(--color-sea) 58%, #020817);
}
.dark .tile-low {
  stop-color: color-mix(in oklab, var(--color-sea) 30%, #020817);
}
</style>
