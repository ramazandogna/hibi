<script setup lang="ts">
import { computed, ref } from 'vue'

import AppScreen from '../components/AppScreen.vue'
import GlassTabs from '../components/GlassTabs.vue'
import LogoMark from '../components/LogoMark.vue'
import TwoLines from '../components/TwoLines.vue'
import type { ScreenName } from '../screens'
import { useWords } from '../words'
import type { Pair } from '../words'

const { t } = useWords()

const TOUR: { screen: ScreenName; tab: Pair; title: Pair; text: Pair }[] = [
  {
    screen: 'today',
    tab: ['Bugün', 'Today'],
    title: ['Dokun, bugün tamam', 'Tap, and today is done'],
    text: [
      'Bütün alışkanlıkların tek ekranda. Son dört gün hemen yanında, serin de.',
      'All your habits on one screen, with the last four days and your streak beside each.',
    ],
  },
  {
    screen: 'week',
    tab: ['Hafta', 'Week'],
    title: ['Haftan yan yana', 'Your week, side by side'],
    text: [
      'Hangi gün ne oldu, tek bakışta. Unuttuğun günü geri dönüp işaretle.',
      'See which day held what. Missed a tap? Go back and mark it.',
    ],
  },
  {
    screen: 'year',
    tab: ['Yıl', 'Year'],
    title: ['Bir yıl, tek sayfa', 'A year on one page'],
    text: [
      'Her kare bir gün. Üstünde nokta olan karede bir notun var, dokun oku.',
      'Every square is a day. A dot means you left a note there: tap to read it.',
    ],
  },
  {
    screen: 'set',
    tab: ['Ayarlar', 'Settings'],
    title: ['Kendine göre ayarla', 'Make it yours'],
    text: [
      'Tema, renk paleti, dil ve bildirimler. Bu sayfada seçtiğin renk buradaki Hibi’de de geçerli.',
      'Theme, palette, language and reminders. The colour you pick on this page shows here too.',
    ],
  },
]

const at = ref(0)
const shown = computed(() => TOUR[at.value]!)
</script>

<template>
  <section id="tour" class="sec mid">
    <TwoLines
      :first="t('Aç, dokun,', 'Open it, tap,')"
      :second="t('günün işlensin.', 'your day is kept.')"
    />
    <p class="say rv">
      {{
        t(
          'Dört ekran, hepsi bu. Aşağıdaki Hibi gerçek ekranların kendisi, içinde örnek veriler var.',
          'Four screens and that is all. The Hibi below is the real interface, filled with sample data.',
        )
      }}
    </p>
    <div style="margin-top: 44px">
      <GlassTabs v-model="at" :labels="TOUR.map(({ tab }) => t(...tab))" />
    </div>
    <div class="stage">
      <div :key="shown.screen" class="phone is-new">
        <AppScreen :name="shown.screen" :label="t('Hibi’nin ekranı', 'A screen of Hibi')" />
      </div>
    </div>
    <div class="tour__say" aria-live="polite">
      <h3>{{ t(...shown.title) }}</h3>
      <p>{{ t(...shown.text) }}</p>
    </div>
    <div class="track" data-c="2" style="margin-top: 50px"></div>
  </section>

  <section class="sec why">
    <div>
      <TwoLines
        :first="t('Bir gün boş kaldı.', 'One day stayed empty.')"
        :second="t('Seninki sürüyor.', 'Yours goes on.')"
      />
      <p class="say rv">
        {{
          t(
            'Hibi kaçırdığın günü yüzüne vurmaz. Uzun bir şeritte tek bir boş karedir, o kadar.',
            'Hibi does not rub a missed day in. In a long line it is one empty square, nothing more.',
          )
        }}
      </p>
      <div class="why__end rv">
        <LogoMark />
        <div>
          <h3>
            {{ t('Yarın', 'Tomorrow is') }}
            <span>{{ t('yeni bir kare.', 'a new square.') }}</span>
          </h3>
          <p>
            {{
              t(
                'Tek bir günü kaçırmak, alışkanlığın oluşmasını ölçülebilir biçimde etkilemiyor. Lally ve ark., 2010',
                'Missing one day did not measurably affect how a habit forms. Lally et al., 2010',
              )
            }}
          </p>
        </div>
      </div>
    </div>
    <div class="week rv">
      <ol aria-hidden="true">
        <li v-for="day in 35" :key="day" :style="{ '--i': day - 1 }">
          <i :class="{ no: day === 18 }"></i>
        </li>
      </ol>
      <p>
        <span>{{ t('Yürüyüş, son beş hafta', 'Walk, the last five weeks') }}</span>
        <b>{{ t('35 günün 34’ü', '34 of 35 days') }}</b>
      </p>
    </div>
    <div class="track" data-c="0" data-shape="hole" style="grid-column: 1/-1"></div>
  </section>
</template>
