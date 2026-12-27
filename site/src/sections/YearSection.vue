<script setup lang="ts">
import { ref, watch } from 'vue'

import AppScreen from '../components/AppScreen.vue'
import GlassTabs from '../components/GlassTabs.vue'
import PalettePicker from '../components/PalettePicker.vue'
import TwoLines from '../components/TwoLines.vue'
import { useWords } from '../words'

/** How many squares of the year are out. */
defineProps<{ count: number }>()

const { t } = useWords()
const kind = ref(0)

watch(kind, (index) => {
  const colour = ['build', 'quit', 'scale'][index]
  document.documentElement.style.setProperty('--year', `var(--${colour})`)
})
</script>

<template>
  <section id="year" class="sec">
    <div class="year__top">
      <div>
        <TwoLines
          :first="t('Kareler birleşir,', 'The squares add up')"
          :second="t('yılın olur.', 'to your year.')"
        />
        <p class="say rv">
          {{
            t(
              'İlk ay gürültü gibi görünür, bir yıl sonra kanıt gibi.',
              'In the first month it looks like noise. After a year it looks like proof.',
            )
          }}
        </p>
      </div>
      <div class="count" aria-hidden="true">{{ count }}</div>
    </div>
    <div class="sheet">
      <div
        id="grid"
        data-c="0"
        data-shape="year"
        role="img"
        :aria-label="t('Örnek bir yıl, 365 kare', 'A sample year of 365 squares')"
      ></div>
      <div>
        <span>{{ t('Her kare bir gün. Örnek veri.', 'Every square is a day. Sample data.') }}</span>
        <GlassTabs
          v-model="kind"
          :labels="[t('Kazan', 'Build'), t('Bırak', 'Quit'), t('Puanla', 'Rate')]"
        />
      </div>
    </div>
  </section>

  <section id="colours" class="sec">
    <div class="hue">
      <div>
        <TwoLines
          :first="t('Bir renge dokun,', 'Tap a colour,')"
          :second="t('hepsi değişsin.', 'everything follows.')"
        />
        <p class="say rv">
          {{
            t(
              'On palet, açık ve koyu. Bu sayfa da ekrandaki Hibi de o an boyanır. İlk girişte Hibi sana aynı şeyi sorar.',
              'Ten palettes, light and dark. This page and the Hibi on it are repainted at once. Hibi asks you the same on your first visit.',
            )
          }}
        </p>
        <PalettePicker />
      </div>
      <div class="phone">
        <AppScreen
          name="today"
          :label="t('Seçtiğin renklerle Hibi', 'Hibi in the colours you chose')"
        />
      </div>
    </div>
    <div class="track" data-c="0" data-shape="rainbow" style="margin-top: 60px"></div>
  </section>

  <section id="everywhere" class="sec mid">
    <TwoLines
      :first="t('Telefonda da bilgisayarda da', 'On your phone or computer,')"
      :second="t('aynı Hibi.', 'the same Hibi.')"
    />
    <p class="say rv">
      {{
        t(
          'Hangi ekranda açarsan aç aynı mobil kabuk, aynı dört sekme, aynı günler.',
          'Whichever screen you open it on: the same mobile shell, the same four tabs, the same days.',
        )
      }}
    </p>
    <div class="devs">
      <div
        class="track"
        data-c="2"
        data-under
        style="position: absolute; left: 0; right: 0; top: 12%"
      ></div>
      <figure class="lap">
        <div>
          <div class="desk">
            <AppScreen name="today" :label="t('Hibi bilgisayarda', 'Hibi on a computer')" />
          </div>
        </div>
      </figure>
      <figure class="tab">
        <div class="desk">
          <AppScreen name="year" :label="t('Hibi tablette', 'Hibi on a tablet')" />
        </div>
      </figure>
      <figure class="phone">
        <AppScreen name="week" :label="t('Hibi telefonda', 'Hibi on a phone')" />
      </figure>
    </div>
    <ul class="names">
      <li v-for="name in ['iPhone', 'Android', 'iPad', 'Mac', 'Windows']" :key="name">
        {{ name }}
      </li>
    </ul>
  </section>
</template>
