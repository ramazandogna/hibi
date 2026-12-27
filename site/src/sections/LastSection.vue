<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'

import SiteIcon from '../components/SiteIcon.vue'
import TryButton from '../components/TryButton.vue'
import TwoLines from '../components/TwoLines.vue'
import { useWords } from '../words'
import type { Pair } from '../words'

const { t } = useWords()

const QUESTIONS: { ask: Pair; answer: Pair }[] = [
  {
    ask: ['Gerçekten ücretsiz mi?', 'Is it really free?'],
    answer: [
      'Evet. Uygulama içi ödeme, kilitli özellik ya da deneme süresi yok. Kart da sorulmaz.',
      'Yes. No in-app purchases, no locked features, no trial, and it never asks for a card.',
    ],
  },
  {
    ask: ['Mağazada neden yok?', 'Why is it not in a store?'],
    answer: [
      'Hibi tarayıcıda açılan bir uygulama. Ana ekranına eklediğinde kendi simgesiyle, adres çubuğu olmadan açılır.',
      'Hibi is an app that opens in the browser. Add it to your Home Screen and it gets its own icon and opens without an address bar.',
    ],
  },
  {
    ask: ['iPhone’da bildirim gelir mi?', 'Do reminders work on iPhone?'],
    answer: [
      'Gelir. Önce Hibi’yi ana ekrana ekle, sonra Ayarlar’dan bildirimleri aç.',
      'They do. Add Hibi to your Home Screen first, then turn reminders on in Settings.',
    ],
  },
  {
    ask: ['Hesap açmam gerekiyor mu?', 'Do I need an account?'],
    answer: [
      'Evet. Günlerin böylece telefonunda da bilgisayarında da aynı kalır. Verini istediğin an indirebilir, hesabını silebilirsin.',
      'Yes, so that your days are the same on your phone and your computer. You can download your data or delete the account at any time.',
    ],
  },
  {
    ask: ['Bir gün kaçırırsam ne olur?', 'What if I miss a day?'],
    answer: [
      'O kare boş kalır, geri kalanı yerinde durur. Unuttuysan geri dönüp işaretleyebilirsin.',
      'That square stays empty and the rest stays put. If you only forgot to mark it, go back and tap it.',
    ],
  },
]

/** The last square is today's, and it is the reader who fills it. */
const done = ref(false)
const mine = useTemplateRef('mine')
const told = computed(() =>
  done.value
    ? t('Bugün tamam. Yarın yeni bir kare.', 'Today is done. Tomorrow is a new square.')
    : t('Kareye dokun.', 'Tap the square.'),
)

function fill() {
  done.value = !done.value
  if (!done.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('i')
    const angle = (i / 16) * Math.PI * 2
    const reach = 95 + (i % 3) * 34
    const [x, y] = [Math.cos(angle) * reach, Math.sin(angle) * reach]
    spark.className = 'spark'
    spark.style.background = `var(--${['build', 'quit', 'scale'][i % 3]})`
    mine.value?.append(spark)
    spark.animate(
      [
        { transform: 'scale(.4)' },
        {
          transform: `translate(${x}px,${y}px) rotate(${90 + i * 20}deg)`,
          opacity: 1,
          offset: 0.55,
        },
        {
          transform: `translate(${x * 1.1}px,${y * 1.1 + 60}px) rotate(${190 + i * 20}deg) scale(.2)`,
          opacity: 0,
        },
      ],
      { duration: 1000, easing: 'cubic-bezier(.2,.7,.3,1)' },
    ).onfinish = () => spark.remove()
  }
}
</script>

<template>
  <section id="faq" class="sec faq">
    <h2 class="rv">{{ t('Merak edilenler', 'Good questions') }}</h2>
    <div class="rv">
      <details v-for="({ ask, answer }, index) in QUESTIONS" :key="index" name="faq">
        <summary>
          <span>{{ t(...ask) }}</span
          ><i aria-hidden="true"></i>
        </summary>
        <p>{{ t(...answer) }}</p>
      </details>
    </div>
  </section>

  <section class="last">
    <div class="track" data-c="0" data-shape="end"></div>
    <button
      id="mine"
      ref="mine"
      type="button"
      :aria-pressed="done"
      :aria-label="t('Bugünü işaretle', 'Mark today')"
      @click="fill"
    >
      <SiteIcon name="tick" />
    </button>
    <TwoLines
      :first="t('Bugünün karesi boş.', 'Today’s square is empty.')"
      :second="t('Doldur.', 'Fill it.')"
    />
    <p class="say" aria-live="polite" style="min-height: 1.5em">{{ told }}</p>
    <div class="row rv" style="margin-top: 14px">
      <TryButton />
      <a class="btn btn--big" href="https://github.com/ramazandogna/hibi">{{
        t('Kaynak kodu ↗', 'Source code ↗')
      }}</a>
    </div>
  </section>
</template>
