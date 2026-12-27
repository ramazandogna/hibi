import { readFileSync } from 'node:fs'

import { PALETTES } from 'rei-kit'
import type { PaletteRoles } from 'rei-kit'
import { describe, expect, it } from 'vitest'

/**
 * Colour is the only thing that says which mode a square belongs to, so a
 * palette that paints two modes alike breaks the app without breaking anything
 * a type checker can see. rei-kit measures its text pairs; this measures the
 * one pairing that is Hibi's.
 */
const css = readFileSync('src/assets/main.css', 'utf8')

/** The palettes whose rated mode main.css moves to the warning colour. */
const moved = [...css.matchAll(/\[data-palette='([\w-]+)'\]/g)].map(([, name]) => name)

function oklab(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((value) => {
    const c = value / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

function distance(a: string, b: string): number {
  const [x, y] = [oklab(a), oklab(b)]
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2])
}

describe('the three modes stay apart', () => {
  const cases = PALETTES.flatMap(({ name, light, dark }) => [
    [name, 'light', light] as const,
    [name, 'dark', dark] as const,
  ])

  it.each(cases)('%s, %s', (name, _mode, roles: PaletteRoles) => {
    const scale = moved.includes(name) ? roles.warning : roles.primary

    // 0.09 is just under the closest pair that still reads as two colours
    // (Nord at night); Sakura's pink and red sit at 0.04.
    expect(distance(scale, roles.positive)).toBeGreaterThan(0.09)
    expect(distance(scale, roles.negative)).toBeGreaterThan(0.09)
    expect(distance(roles.positive, roles.negative)).toBeGreaterThan(0.09)
  })
})
