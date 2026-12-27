import { SWATCHES } from './appearance'

/*
 * One square for each day, laid along the page while it is read.
 *
 * 1. `route` goes from one [data-c] track to the next on a grid, down the margins
 *    and across the scenes. data-c is the kind of day; data-shape what is special
 *    about the stretch; data-under puts it behind the content.
 * 2. Scroll decides how many squares are out. They belong to the page, so they
 *    move with it.
 * 3. Only squares that change are touched, and nothing runs while the page is still.
 */

const KINDS = ['build', 'quit', 'scale'] as const
const YEAR = 365
const SVG = 'http://www.w3.org/2000/svg'

interface Cell {
  /** Grid column and row, in squares. */
  x: number
  y: number
  /** Index into KINDS. */
  kind: number
  under?: boolean
  hole?: boolean
  year?: boolean
  /** 0 full, 1 pale, 2 between: a year is not even. */
  level?: number
  /** A colour of its own, for the stretch that shows the palettes. */
  colour?: string
}

type Look = Omit<Cell, 'x' | 'y'>

/** Square `index` is the last one out when the page is scrolled to `top`. */
interface Stop {
  index: number
  top: number
}

interface Parts {
  page: HTMLElement
  under: SVGSVGElement
  over: SVGSVGElement
  /** The marker on the newest square. */
  today: HTMLElement
  /** Called with how many squares of the year are out. */
  onCount: (count: number) => void
}

function find(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) throw new Error(`day-squares: no ${selector} on the page`)
  return element
}

/**
 * Draws the squares and follows the scroll.
 *
 * @param parts The elements it draws into.
 * @returns Stops it.
 */
export function startDaySquares({ page, under, over, today, onCount }: Parts): () => void {
  const root = document.documentElement
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches

  /** Side of a grid square, in px. */
  let size = 19
  let cells: Cell[] = []
  let squares: SVGRectElement[] = []
  let stops: Stop[] = []
  /** The last square of the first screen; they come out by themselves. */
  let hero = 0
  let yearStart = 0

  let shown = 0
  let position = 0
  let begun = false
  let frameId = 0
  let before = 0
  let builtWidth = 0
  let builtHeight = 0

  function route() {
    size = parseFloat(getComputedStyle(root).getPropertyValue('--c'))
    const out: Cell[] = []
    const marks: Stop[] = []
    const grid = (px: number) => Math.round(px / size)
    const { left, right } = find('[data-days-body]').getBoundingClientRect()
    const far = left > 60 ? 1 : 0
    const gutterLeft = Math.max(0, Math.floor((left - size * 1.15) / size) - far)
    const gutterRight = Math.min(
      Math.floor(root.clientWidth / size) - 1,
      Math.ceil((right + size * 0.15) / size) + far,
    )

    let x = 0
    let y = 0
    const put = (look: Look) => out.push({ x, y, ...look })
    const across = (to: number, look: Look | ((column: number) => Look)) => {
      while (x !== to) {
        x += Math.sign(to - x)
        put(typeof look === 'function' ? look(x) : look)
      }
    }
    const down = (to: number, look: Look) => {
      while (y !== to) {
        y += Math.sign(to - y)
        put(look)
      }
    }
    const line = innerHeight * 0.62
    const stop = (top: number) => marks.push({ index: out.length - 1, top })
    const same = (): Look => ({ kind: out.at(-1)?.kind ?? 2 })

    const tracks = [...page.querySelectorAll<HTMLElement>('[data-c]')]
    // Two cards side by side are crossed in the order in which the squares come to them.
    const [one, two] = tracks.filter((track) => 'pair' in track.dataset)
    if (
      one &&
      two &&
      Math.abs(one.getBoundingClientRect().top - two.getBoundingClientRect().top) < size
    ) {
      tracks.splice(tracks.indexOf(one), 2, two, one)
    }

    for (const track of tracks) {
      const box = track.getBoundingClientRect()
      const top = box.top + scrollY
      const { shape } = track.dataset
      const look: Look = { kind: Number(track.dataset.c), under: 'under' in track.dataset }
      const low = box.left < left + size * 2 ? gutterLeft : grid(box.left)
      const high = box.right > right - size * 2 ? gutterRight : grid(box.right) - 1
      const middle = grid(top + box.height / 2 - size / 2)

      if (!out.length) {
        x = grid(left)
        y = middle
        put(look)
      } else if (shape !== 'year') {
        const link = same()
        stop(y * size - line)
        down(middle, link)
        stop(y * size - line)
      }

      if (shape === 'year') {
        const fits = (rows: number) => Math.ceil(YEAR / rows) * size <= box.width + 1
        const rows = fits(7) ? 7 : fits(14) ? 14 : 21
        const columns = Math.ceil(YEAR / rows)
        const x0 = Math.ceil((box.left + (box.width - columns * size) / 2 - 1) / size)
        const y0 = grid(top)
        const link = same()
        track.style.height = `${rows * size}px`

        stop(y * size - line)
        // It always enters on the first of January.
        if (x > x0) {
          down(y0 - 3, link)
          across(gutterLeft, link)
        }
        down(y0, link)
        across(x0 - 1, link)
        stop(y0 * size - innerHeight * 0.8)

        yearStart = out.length
        let seed = 11
        for (let day = 0; day < YEAR; day++) {
          const column = Math.floor(day / rows)
          const row = day % rows
          x = x0 + column
          y = y0 + (column % 2 ? rows - 1 - row : row)
          seed = (seed * 16807) % 2147483647
          const chance = seed / 2147483647
          const late = (day / YEAR) * 0.5 // fuller towards December
          put({
            kind: 0,
            year: true,
            level: chance > 0.35 + late ? 1 : chance > 0.2 + late ? 2 : 0,
          })
        }
        stop((y0 + rows / 2) * size - innerHeight * 0.36)
        across(gutterRight, { kind: 0 })
        continue
      }

      const start = x
      const near = Math.abs(x - low) <= Math.abs(x - high)
      const to = shape === 'end' ? grid((left + right) / 2 - size / 2) : near ? high : low
      const half = Math.round((start + to) / 2)
      const top0 = y * size - line

      if (marks.length) stop(top0 - 90)
      across(to, (column) => {
        if (shape === 'hole' && column === half) return { ...look, hole: true }
        if (shape === 'mix') return { ...look, kind: (column * 7 + (column >> 2)) % 3 }
        if (shape === 'rainbow') {
          const share = Math.abs(column - start) / (Math.abs(to - start) + 1)
          const colour = SWATCHES[Math.floor(share * SWATCHES.length)]?.colours[2]
          return colour ? { ...look, colour } : look
        }
        return look
      })
      if (shape === 'end') down(y + 1, look)
      stop(top0 + 110)
      if (track.closest('.first')) hero = out.length - 1
    }

    return { out, marks }
  }

  function draw(cell: Cell, night: { from: number; to: number }) {
    const rect = document.createElementNS(SVG, 'rect')
    const side = size * 0.84
    const gap = (size - side) / 2
    const top = cell.y * size
    const attributes = {
      x: cell.x * size + gap,
      y: top + gap,
      width: side,
      height: side,
      rx: side * 0.31,
    }
    for (const [name, value] of Object.entries(attributes)) rect.setAttribute(name, String(value))

    rect.classList.add('d', cell.year ? 'ky' : `k${cell.kind}`)
    if (cell.level) rect.classList.add(`l${cell.level}`)
    if (cell.hole) rect.classList.add('hole')
    if (top > night.from && top < night.to) rect.classList.add('at-night')
    if (cell.colour) rect.style.setProperty('--f', cell.colour)
    return rect
  }

  function build() {
    for (const layer of [under, over]) {
      layer.setAttribute('height', '0')
      layer.replaceChildren()
    }
    const { out, marks } = route()
    const max = Math.max(1, root.scrollHeight - innerHeight)
    const dark = find('.night').getBoundingClientRect()
    const night = { from: dark.top + scrollY - size, to: dark.bottom + scrollY - size * 0.5 }
    const height = String(page.scrollHeight)

    cells = out
    squares = cells.map((cell) => draw(cell, night))
    under.setAttribute('height', height)
    over.setAttribute('height', height)
    under.append(...squares.filter((_, index) => cells[index]?.under))
    over.append(...squares.filter((_, index) => !cells[index]?.under))

    // Never going back, and finished before the page ends.
    let last = 0
    stops = [{ top: 0, index: hero }]
    for (const mark of marks) {
      if (mark.index <= hero) continue
      last = Math.max(last + 1, mark.top)
      stops.push({ top: last, index: mark.index })
    }
    const end = max - 30
    if (last > end) {
      for (const mark of stops) {
        if (mark.top <= end - 500) continue
        mark.top = end - 500 + ((mark.top - end + 500) * 500) / (last - end + 500)
      }
      last = stops.at(-1)?.top ?? 0
    }
    stops.push({ top: Math.max(end, last + 1), index: cells.length - 1 })

    shown = 0
    builtWidth = innerWidth
    builtHeight = page.offsetHeight
    position = !begun && !still && scrollY < 40 ? 0 : aim()
    begun = true
    lay(true)
  }

  /** @returns The square that belongs to the current scroll position. */
  function aim() {
    let next = 1
    while (next < stops.length - 1 && (stops[next]?.top ?? 0) < scrollY) next++
    const from = stops[next - 1]
    const to = stops[next]
    if (!from || !to) return 0
    const share = Math.min(1, Math.max(0, (scrollY - from.top) / (to.top - from.top)))
    return from.index + (to.index - from.index) * share
  }

  function lay(quiet = false) {
    const target = Math.min(cells.length, Math.floor(position) + 1)
    // A jump across the page sets them down; only a few at a time spring out.
    const calm = quiet || Math.abs(target - shown) > 60
    for (; shown < target; shown++) {
      const square = squares[shown]
      if (!square) break
      square.style.animation = calm ? 'none' : ''
      square.classList.add('on')
    }
    for (; shown > target; shown--) squares[shown - 1]?.classList.remove('on')

    const newest = cells[shown - 1]
    if (!newest) return
    today.style.transform = `translate(${(newest.x + 0.5) * size}px,${(newest.y + 0.5) * size}px)`
    today.style.setProperty(
      '--now',
      newest.colour ?? `var(--${newest.year ? 'year' : KINDS[newest.kind]})`,
    )
    today.classList.toggle('is-home', shown === cells.length)
    onCount(Math.max(0, Math.min(YEAR, shown - yearStart)))
  }

  function frame(now: number) {
    frameId = 0
    const seconds = Math.min(0.04, Math.max(0.001, (now - before) / 1000))
    const to = aim()
    const rest = to - position
    const pace = scrollY < 40 && position < hero ? 3 : 11
    before = now
    position =
      still || Math.abs(rest) < 0.4 ? to : position + rest * (1 - Math.exp(-seconds * pace))
    lay()
    if (position !== to) frameId = requestAnimationFrame(frame)
  }

  function wake() {
    if (frameId) return
    before = performance.now()
    frameId = requestAnimationFrame(frame)
  }

  build()
  wake()
  const sizes = new ResizeObserver(() => {
    if (innerWidth === builtWidth && Math.abs(page.offsetHeight - builtHeight) <= 2) return
    build()
    wake()
  })
  sizes.observe(page)
  addEventListener('scroll', wake, { passive: true })

  return () => {
    sizes.disconnect()
    removeEventListener('scroll', wake)
    cancelAnimationFrame(frameId)
  }
}
