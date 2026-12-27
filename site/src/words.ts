import { computed } from 'vue'
import { useRoute } from 'vue-router'

export type Lang = 'tr' | 'en'

/** A sentence in both languages, Turkish first. */
export type Pair = readonly [tr: string, en: string]

export const LANG_KEY = 'hibi-site-lang'

/**
 * The page's language, and its words.
 *
 * Both languages stand next to each other where they are used: there are two,
 * and a sentence that is changed in one is then hard to forget in the other.
 *
 * @returns `lang`, and `t`, which picks one of two sentences.
 * @example
 * const { t } = useWords()
 * t('Yıl', 'Year')
 */
export function useWords() {
  const route = useRoute()
  const lang = computed<Lang>(() => (route.meta.lang === 'en' ? 'en' : 'tr'))
  const t = (...pair: Pair) => pair[lang.value === 'tr' ? 0 : 1]

  return { lang, t }
}
