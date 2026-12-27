<script setup lang="ts">
import { PALETTES, usePalette } from 'rei-kit'

/**
 * rei-kit's ten palettes, as native radios.
 *
 * Native because the arrow keys, the single tab stop and the announcement all
 * come with them. Stored on the device, like the material: how the app looks on
 * this phone is not a fact about the account.
 */
const palette = usePalette()
</script>

<template>
  <fieldset class="grid grid-cols-2 gap-2">
    <legend class="sr-only">{{ $t('settings.palette') }}</legend>

    <label
      v-for="option in PALETTES"
      :key="option.name"
      class="border-hair rounded-card has-checked:border-sea has-checked:ring-sea has-focus-visible:outline-sea flex min-h-11 cursor-pointer items-center gap-2.5 border px-2.5 py-2 has-checked:ring-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
    >
      <input v-model="palette" type="radio" name="palette" class="sr-only" :value="option.name" />
      <span class="grid size-7 shrink-0 grid-cols-2 overflow-hidden rounded-md" aria-hidden="true">
        <span
          v-for="(colour, index) in option.swatch"
          :key="index"
          :style="{ background: colour }"
        />
      </span>
      <span class="text-ink truncate text-sm font-medium">{{ option.label }}</span>
    </label>
  </fieldset>
</template>
