<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'

import { startAppearance, useAppearance } from './appearance'
import LogoSource from './components/LogoSource.vue'
import SiteBar from './components/SiteBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteIcon from './components/SiteIcon.vue'
import { startDaySquares } from './day-squares'
import FeaturesSection from './sections/FeaturesSection.vue'
import FreeSection from './sections/FreeSection.vue'
import HeroSection from './sections/HeroSection.vue'
import LastSection from './sections/LastSection.vue'
import NightSection from './sections/NightSection.vue'
import TourSection from './sections/TourSection.vue'
import YearSection from './sections/YearSection.vue'
import { useWords } from './words'

/** Search engines and link previews want whole addresses. */
const SITE = (import.meta.env.VITE_SITE_URL || 'https://hibi-habit.vercel.app').replace(/\/$/, '')

const { lang, t } = useWords()
const { dark } = useAppearance()

const title = computed(() =>
  t('Hibi: ücretsiz alışkanlık ve ruh hâli takibi', 'Hibi: free habit and mood tracker'),
)
const description = computed(() =>
  t(
    'Kazanmak istediğini, bırakmak istediğini ve nasıl hissettiğini tek dokunuşla işaretle. Her gün bir kare, 365 kare senin yılın. Ücretsiz, her cihazda.',
    'Mark what you want to build, what you want to quit and how you feel, with one tap. Each day is a square, and 365 of them are your year. Free, on every device.',
  ),
)
const address = computed(() => (lang.value === 'tr' ? `${SITE}/` : `${SITE}/en`))
const card = computed(() => `${SITE}/${lang.value === 'tr' ? 'og.png' : 'og-en.png'}`)

useHead({
  htmlAttrs: { lang },
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Hibi' },
    { property: 'og:locale', content: () => t('tr_TR', 'en_US') },
    { property: 'og:url', content: address },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: card },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'theme-color', content: () => (dark.value ? '#07141a' : '#f4faf8') },
  ],
  link: [
    { rel: 'canonical', href: address },
    { rel: 'alternate', hreflang: 'tr', href: `${SITE}/` },
    { rel: 'alternate', hreflang: 'en', href: `${SITE}/en` },
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/` },
  ],
})

/** ramazandogna.com, in the language and theme of this page. */
const home = computed(
  () => `https://ramazandogna.com/${t('tr/?', '?lang=en&')}theme=${dark.value ? 'dark' : 'light'}`,
)

const page = useTemplateRef('page')
const under = useTemplateRef('under')
const over = useTemplateRef('over')
const today = useTemplateRef('today')
const count = ref(0)
const deep = ref(false)

const onScroll = () => {
  deep.value = scrollY > innerHeight * 0.7
}
const onPointer = (event: PointerEvent) => {
  const look = `${((event.clientX / innerWidth) * 100).toFixed(1)}%`
  document.documentElement.style.setProperty('--look', look)
}
const toTop = () => scrollTo({ top: 0 })

let stopSquares: (() => void) | undefined
let seen: IntersectionObserver | undefined

onMounted(() => {
  startAppearance()

  if (page.value && under.value && over.value && today.value) {
    stopSquares = startDaySquares({
      page: page.value,
      under: under.value,
      over: over.value,
      today: today.value,
      onCount: (value) => {
        count.value = value
      },
    })
  }

  seen = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add('in')
        seen?.unobserve(target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  for (const element of document.querySelectorAll('.rv')) seen.observe(element)

  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('pointermove', onPointer, { passive: true })
})

onUnmounted(() => {
  stopSquares?.()
  seen?.disconnect()
  removeEventListener('scroll', onScroll)
  removeEventListener('pointermove', onPointer)
})
</script>

<template>
  <LogoSource />
  <div class="air" aria-hidden="true"></div>
  <SiteBar :home="home" />
  <div id="page" ref="page">
    <svg id="under" ref="under" class="strip" aria-hidden="true"></svg>
    <svg id="over" ref="over" class="strip" aria-hidden="true"></svg>
    <div id="today" ref="today" aria-hidden="true"></div>
    <main id="top">
      <HeroSection />
      <TourSection />
      <FeaturesSection />
      <YearSection :count="count" />
      <NightSection />
      <FreeSection />
      <LastSection />
    </main>
    <SiteFooter :home="home" />
  </div>
  <button
    class="up"
    :class="{ 'is-shown': deep }"
    type="button"
    :aria-label="t('Yukarı çık', 'Back to top')"
    @click="toTop"
  >
    <SiteIcon name="up" />
  </button>
</template>
