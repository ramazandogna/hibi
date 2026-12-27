import { PALETTES, setPaletteStorageKey, setThemeStorageKey, usePalette, useTheme } from 'rei-kit'
import type { PaletteName } from 'rei-kit'
import { ref, watch } from 'vue'

/*
 * What the page shows. The prerendered HTML knows neither the visitor's theme
 * nor their palette, so both start at the default and take the real value once
 * the page is alive; the script in index.html has coloured it before that.
 */
const palette = ref<PaletteName>('rei')
const dark = ref(false)

/** Each palette with the three colours of a day: built, quit, rated. */
export const SWATCHES = PALETTES.map(({ name, label, light }) => ({
  name,
  label,
  colours: [light.positive, light.negative, light.primary] as const,
}))

/** @returns The page's palette and theme, and the ways to change them. */
export function useAppearance() {
  return {
    palette,
    dark,
    choosePalette: (name: PaletteName) => (usePalette().value = name),
    toggleTheme: () => (useTheme().value = dark.value ? 'light' : 'dark'),
  }
}

/**
 * Reads the stored choices and follows them, and the system while there is none.
 *
 * The storage keys are the app's: one address, one look.
 */
export function startAppearance() {
  setThemeStorageKey('hibi-theme')
  setPaletteStorageKey('hibi-palette')

  const theme = useTheme()
  const night = matchMedia('(prefers-color-scheme: dark)')
  const follow = () => {
    dark.value = theme.value === 'dark' || (theme.value === 'system' && night.matches)
  }

  watch(theme, follow, { immediate: true })
  night.addEventListener('change', follow)

  watch(
    usePalette(),
    (name) => {
      palette.value = name
      // The kit marks Rei by the absence of the attribute; here it is one of ten.
      document.documentElement.dataset.palette = name
    },
    { immediate: true },
  )
}
