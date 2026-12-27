<script setup lang="ts">
import { computed, ref } from 'vue'

import { useWords } from '../words'
import type { Pair } from '../words'

const { t } = useWords()
const rating = ref(4)

const note = computed(() =>
  t('Yağmur vardı, yine de çıktım. İyi geldi.', 'It rained and I went anyway. Glad I did.').split(
    ' ',
  ),
)

const GOALS: { colour: string; width: number; text: Pair }[] = [
  { colour: 'build', width: 80, text: ['Kitap oku, 5 günün 4’ü', 'Read, 4 of 5 days'] },
  { colour: 'scale', width: 100, text: ['Yürüyüş, 7 günün 7’si', 'Walk, 7 of 7 days'] },
  { colour: 'quit', width: 57, text: ['Gece ekranı, 7 günün 4’ü', 'Late scrolling, 4 of 7 days'] },
]
</script>

<template>
  <section id="features" class="sec">
    <h2 class="rv">
      {{ t('Her alışkanlık aynı şey değildir.', 'Not every habit is the same thing.') }}
    </h2>
    <p class="say rv">
      {{
        t(
          'Kitap okumakla sigarayı bırakmak aynı kareyle anlatılmaz. Hibi önce türünü sorar, sonra kareye anlamını verir.',
          'Reading more and quitting smoking are not the same square. Hibi asks which kind it is, then gives the square its meaning.',
        )
      }}
    </p>
    <div class="cells" data-days-body>
      <article class="cell rv cell--wide cell--glass">
        <div>
          <div class="run">
            <b>12</b><small>{{ t('günlük seri', 'days in a row') }}</small>
          </div>
          <div class="track" data-c="0" data-pair></div>
        </div>
        <div>
          <h3>{{ t('Kazan', 'Build') }}</h3>
          <p>
            {{
              t(
                'Yaptığın her gün bir kare. Seri, art arda yaptığın günleri sayar.',
                'A square for every day you did it. The streak counts the days in a row.',
              )
            }}
          </p>
        </div>
      </article>
      <article class="cell rv cell--wide">
        <div>
          <div class="run">
            <b>30</b><small>{{ t('temiz gün', 'days free of it') }}</small>
          </div>
          <div class="track" data-c="1" data-pair></div>
        </div>
        <div>
          <h3>{{ t('Bırak', 'Quit') }}</h3>
          <p>
            {{
              t(
                'Uzak durduğun her gün bir kare. Ne kadar zamandır temiz olduğunu görürsün.',
                'A square for every day you stayed away, so you can see how long you have been free of it.',
              )
            }}
          </p>
        </div>
      </article>
      <article class="cell rv">
        <div class="rate" role="group" :aria-label="t('Bugünün puanı', 'Today’s rating')">
          <button
            v-for="value in 5"
            :key="value"
            type="button"
            :style="{ '--i': value - 1 }"
            :aria-pressed="value === rating"
            @click="rating = value"
          >
            {{ value }}
          </button>
        </div>
        <div>
          <h3>{{ t('Puanla', 'Rate') }}</h3>
          <p>
            {{
              t(
                'Ruh hâlin, enerjin, uykun. Güne 1 ile 5 arasında bir puan ver, renk koyulaşsın.',
                'Mood, energy, sleep. Give the day a 1 to 5 and the colour deepens.',
              )
            }}
          </p>
        </div>
      </article>
      <article class="cell rv">
        <div class="says" aria-hidden="true">
          <p>
            <template v-for="(word, index) in note" :key="index"
              ><span :style="{ '--i': index }">{{ word }}</span
              >{{ ' ' }}</template
            >
          </p>
        </div>
        <div>
          <h3>
            {{
              t('Kare ne olduğunu söyler, not nedenini', 'The square says what, the note says why')
            }}
          </h3>
          <p>
            {{
              t(
                'Güne bir cümle bırak. Aylar sonra o kareye dokun, yeniden oku.',
                'Leave a line for the day. Months later, tap that square and read it again.',
              )
            }}
          </p>
        </div>
      </article>
      <article class="cell rv">
        <ul class="bars" aria-hidden="true">
          <li v-for="{ colour, width, text } in GOALS" :key="colour">
            <i :style="{ '--c': `var(--${colour})`, '--w': `${width}%` }"></i>
            <span>{{ t(...text) }}</span>
          </li>
        </ul>
        <div>
          <h3>{{ t('Her gün olmak zorunda değil', 'It need not be every day') }}</h3>
          <p>
            {{
              t(
                'Haftada kaç gün istediğini söyle. Beş gün yeterse altıncıyı sormaz.',
                'Say how many days a week you want. If five is enough, it will not ask for a sixth.',
              )
            }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
