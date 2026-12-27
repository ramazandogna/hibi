<script setup lang="ts">
import AppScreen from '../components/AppScreen.vue'
import SiteIcon from '../components/SiteIcon.vue'
import TryButton from '../components/TryButton.vue'
import { useWords } from '../words'
import type { Pair } from '../words'

const { t } = useWords()

const JOBS: {
  icon: 'build' | 'quit' | 'scale' | 'note'
  colour: string
  name: Pair
  what: Pair
}[] = [
  {
    icon: 'build',
    colour: 'build',
    name: ['Kazan', 'Build'],
    what: ['Yapmak istediğin günleri say', 'Count the days you did it'],
  },
  {
    icon: 'quit',
    colour: 'quit',
    name: ['Bırak', 'Quit'],
    what: ['Uzak durduğun günleri say', 'Count the days you stayed away'],
  },
  {
    icon: 'scale',
    colour: 'scale',
    name: ['Puanla', 'Rate'],
    what: ['Ruh hâline 1 ile 5 arası ver', 'Give your mood a 1 to 5'],
  },
  {
    icon: 'note',
    colour: 'main',
    name: ['Not al', 'Note'],
    what: ['Güne bir cümle bırak', 'Leave one line for the day'],
  },
]
</script>

<template>
  <section class="first">
    <div class="first__text">
      <p class="tag rv">
        {{
          t(
            'Ücretsiz alışkanlık ve ruh hâli takibi · Her cihazda',
            'Free habit and mood tracker · On every device',
          )
        }}
      </p>
      <h1 class="rv">
        {{ t('Günler geçer.', 'Days go by.') }}<br /><span>{{
          t('Hibi’de kalır.', 'Hibi keeps them.')
        }}</span>
      </h1>
      <p class="say rv">
        {{
          t(
            'Hibi, Japoncada “günler” demek. Kazanmak istediğini, bırakmak istediğini ve nasıl hissettiğini tek dokunuşla işaretle. Her gün bir kare; kareler birleşince senin yılın.',
            'Hibi means “days” in Japanese. Mark what you want to build, what you want to quit and how you feel, with one tap. Each day is a square, and the squares become your year.',
          )
        }}
      </p>
      <div class="row rv">
        <TryButton />
        <a class="btn btn--big" href="#tour">
          <SiteIcon name="down" /><span>{{ t('Hibi’yle tanış', 'Meet Hibi') }}</span>
        </a>
      </div>
      <p class="facts rv">
        <span
          ><b>{{ t('0 ₺', 'Free') }}</b> {{ t('her şey dahil', 'with everything in it') }}</span
        ><i></i>
        <span>{{
          t('Aşağı kaydır, günler dizilsin.', 'Scroll down and watch the days line up.')
        }}</span>
      </p>
    </div>
    <div class="phone">
      <AppScreen name="today" :label="t('Hibi’nin Bugün ekranı', 'The Today screen of Hibi')" />
    </div>
    <div class="track" data-c="2" data-shape="mix" data-under></div>
  </section>

  <ul class="jobs rv" aria-label="Hibi">
    <li v-for="{ icon, colour, name, what } in JOBS" :key="icon">
      <i :style="{ '--c': `var(--${colour})` }"><SiteIcon :name="icon" /></i>
      <div>
        <b>{{ t(...name) }}</b
        ><span>{{ t(...what) }}</span>
      </div>
    </li>
  </ul>
</template>
