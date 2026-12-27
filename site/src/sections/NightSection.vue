<script setup lang="ts">
import LogoMark from '../components/LogoMark.vue'
import TwoLines from '../components/TwoLines.vue'
import { useWords } from '../words'

const { t } = useWords()
</script>

<template>
  <section class="night">
    <div class="night__in">
      <div class="night__part">
        <p class="made rv">
          <b>rei-kit</b><span>{{ t('Vue 3 ve Tailwind 4', 'Vue 3 and Tailwind 4') }}</span>
        </p>
        <TwoLines
          :first="t('Kendi tasarım kitimle.', 'My own design kit.')"
          :second="t('Kendi elimle.', 'My own hands.')"
        />
        <p class="say rv">
          {{
            t(
              'Hibi’nin düğmeleri, sekmeleri ve renkleri rei-kit’ten gelir. rei-kit de Hibi’nin içinden doğdu.',
              'Hibi’s buttons, tabs and colours come from rei-kit, and rei-kit itself grew out of Hibi.',
            )
          }}
        </p>
        <ul class="tally rv">
          <li>
            <b>105</b><span>{{ t('erişilebilir bileşen', 'accessible components') }}</span>
          </li>
          <li>
            <b>10</b><span>{{ t('palet, açık ve koyu', 'palettes, light and dark') }}</span>
          </li>
          <li>
            <b>4</b
            ><span>{{
              t('malzeme: sade, cam, brütal, yumuşak', 'materials: quiet, glass, brutal, soft')
            }}</span>
          </li>
        </ul>
        <a class="btn rv" href="https://github.com/ramazandogna/rei-kit">{{
          t('rei-kit’i gör ↗', 'See rei-kit ↗')
        }}</a>
      </div>
      <div class="track" data-c="0"></div>
      <div class="night__part night__two">
        <div>
          <TwoLines
            :first="t('Günde iki bildirim.', 'Two reminders a day.')"
            :second="t('Başka hiç.', 'Never more.')"
          />
          <p class="say rv">
            {{
              t(
                'Biri günü açar, biri kapatır. Hibi kapalıyken de gelir. İstemezsen tek düğmeyle susar.',
                'One opens the day and one closes it. They come even when Hibi is closed, and one switch silences both.',
              )
            }}
          </p>
        </div>
        <ul class="push rv">
          <li style="--i: 0">
            <LogoMark /><b>{{ t('Yeni bir kare', 'A new square') }}</b
            ><time>{{ t('Sabah', 'Morning') }}</time>
            <span>{{
              t(
                '2 yapılacak, 1 bırakılacak. Küçük olsun, ama olsun.',
                '2 to do, 1 to leave. Small is fine.',
              )
            }}</span>
          </li>
          <li style="--i: 1">
            <LogoMark /><b>{{ t('Gün kapanmadan', 'Before the day ends') }}</b
            ><time>{{ t('Akşam', 'Evening') }}</time>
            <span>{{
              t(
                'Geriye 1 kaldı. En küçüğünü yap, gün sayılsın.',
                '1 left. Do the smallest one and the day counts.',
              )
            }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
