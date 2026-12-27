/** The invented year on the landing site's screens. Nobody's real days. */

const user = {
  id: '11111111-1111-4111-8111-111111111111',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'deniz@example.com',
  app_metadata: {},
  user_metadata: {},
  created_at: '2026-01-02T08:00:00Z',
}

const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
const expires = Math.floor(Date.now() / 1000) + 86_400

/** Signed by nobody: it only has to look like a session to the client. */
export const session = {
  access_token: `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp: expires, role: 'authenticated' })}.x`,
  refresh_token: 'r',
  token_type: 'bearer',
  expires_in: 86_400,
  expires_at: expires,
  user,
}

/** The day on the screens: a Saturday, so the week is nearly full. */
export const TODAY = new Date(2026, 11, 26, 20)

const NAMES = {
  tr: ['Kitap oku', 'Yürüyüş', 'Gece ekranı', 'Ruh hâlim'],
  en: ['Read', 'Walk', 'Late scrolling', 'How I feel'],
}
const NOTE = {
  tr: 'Yağmur vardı, yine de çıktım. İyi geldi.',
  en: 'It rained and I went anyway. Glad I did.',
}

const dateKey = (date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-')

/** Rows as Supabase would return them, the same on every run. */
export function sampleData(lang) {
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  const kinds = ['build', 'build', 'quit', 'scale']
  const habits = kinds.map((kind, index) => ({
    id: `h${index + 1}`,
    user_id: user.id,
    archived_at: null,
    created_at: '2026-01-02T08:00:00Z',
    color: null,
    icon: null,
    kind,
    name: NAMES[lang][index],
    target_per_week: index === 0 ? 5 : 7,
    sort_order: index,
  }))

  const entries = []
  const day_notes = []
  const end = TODAY
  const date = new Date(end.getFullYear(), 0, 2)

  for (let day = 0; date <= end; day++, date.setDate(date.getDate() + 1)) {
    const entry_date = dateKey(date)
    const left = (end - date) / 864e5

    habits.forEach((habit, index) => {
      const chance = [0.5 + 0.4 * Math.min(1, day / 200), 0.72, 0.8, 0.94][index]
      // The last days are the ones the Today screen shows: a streak, and one gap.
      const marked = left < 9 ? index !== 0 || date.getDay() !== 0 : random() < chance
      if (!marked || (left < 1 && index > 1)) return
      entries.push({
        id: `e${entries.length}`,
        habit_id: habit.id,
        user_id: user.id,
        entry_date,
        created_at: `${entry_date}T09:00:00Z`,
        value: habit.kind === 'scale' ? 1 + Math.min(4, Math.floor(2 + random() * 3)) : 1,
        note: random() < 0.05 ? NOTE[lang] : null,
      })
    })

    if (random() < 0.08) {
      day_notes.push({
        id: `n${day}`,
        user_id: user.id,
        entry_date,
        body: NOTE[lang],
        updated_at: `${entry_date}T20:00:00Z`,
      })
    }
  }

  const profiles = [
    {
      id: user.id,
      display_name: 'Deniz',
      theme: 'light',
      week_starts_on: 1,
      locale: lang,
      created_at: '2026-01-02T08:00:00Z',
      updated_at: '2026-01-02T08:00:00Z',
    },
  ]

  return { habits, entries, day_notes, profiles }
}

/** Answers every Supabase request of a browser context from `data`. */
export async function answerWith(context, data) {
  await context.route(/supabase\.co/, async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    const table = url.pathname.split('/').pop()
    if (url.pathname.includes('/auth/')) {
      return route.fulfill({ json: table === 'user' ? user : {} })
    }

    let rows = data[table] ?? []
    for (const [column, filter] of url.searchParams) {
      const [, operator, value] = /^(gte|lte|eq|is)\.(.*)$/.exec(filter) ?? []
      if (operator === 'gte') rows = rows.filter((row) => row[column] >= value)
      if (operator === 'lte') rows = rows.filter((row) => row[column] <= value)
      if (operator === 'eq') rows = rows.filter((row) => String(row[column]) === value)
      if (operator === 'is') rows = rows.filter((row) => row[column] === null)
    }
    rows = rows.slice(Number(url.searchParams.get('offset') ?? 0))

    const single = (request.headers()['accept'] ?? '').includes('vnd.pgrst.object')
    return route.fulfill({
      json: single ? (rows[0] ?? {}) : rows,
      headers: {
        'content-range': `0-${rows.length}/${rows.length}`,
        'access-control-allow-origin': '*',
        'access-control-expose-headers': '*',
      },
    })
  })
}
