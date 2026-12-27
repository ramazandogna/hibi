<script setup lang="ts">
import SiteIcon from '../components/SiteIcon.vue'
import TryButton from '../components/TryButton.vue'
import TwoLines from '../components/TwoLines.vue'
import { useWords } from '../words'
import type { Pair } from '../words'

const { t } = useWords()

const LANGUAGES = 'Türkçe, English, 日本語, 中文'

const INCLUDED: { name: Pair; much: Pair }[] = [
  { name: ['Alışkanlık', 'Habits'], much: ['Sınırsız', 'Unlimited'] },
  { name: ['Not', 'Notes'], much: ['Sınırsız', 'Unlimited'] },
  { name: ['Renk paleti', 'Palettes'], much: ['10', '10'] },
  { name: ['Dil', 'Languages'], much: [LANGUAGES, LANGUAGES] },
]

const STEPS: { name: Pair; what: Pair }[] = [
  {
    name: ['Aç', 'Open'],
    what: ['Tarayıcında aç, hesabını oluştur', 'Open it in your browser and sign up'],
  },
  { name: ['Ekle', 'Add'], what: ['Ana ekranına ekle', 'Add it to your Home Screen'] },
  {
    name: ['Kullan', 'Use'],
    what: ['Adres çubuğu olmadan, uygulama gibi', 'No address bar, just an app'],
  },
]
</script>

<template>
  <section id="free" class="sec">
    <h2 class="rv">
      {{ t('Her şey açık, her şey ücretsiz.', 'Everything open, everything free.') }}
    </h2>
    <p class="say rv">
      {{
        t(
          '“Yükselt” ekranı çıkmaz, çünkü yükseltecek bir şey yok.',
          'No upgrade screen, because there is nothing to upgrade to.',
        )
      }}
    </p>
    <div class="safe">
      <article class="cell cell--open rv">
        <div class="zero">0 ₺</div>
        <div>
          <h3>{{ t('Uygulama içi ödeme yok', 'No in-app purchases') }}</h3>
          <p>
            {{
              t(
                'Kilitli özellik yok, deneme süresi yok, kart sorulmaz.',
                'No locked features, no trial, and it never asks for a card.',
              )
            }}
          </p>
        </div>
      </article>
      <article class="cell ask rv">
        <h3>{{ t('Hepsi içinde', 'All of it is included') }}</h3>
        <ul>
          <li v-for="{ name, much } in INCLUDED" :key="name[1]">
            <b>{{ t(...name) }}</b
            ><span>{{ t(...much) }}</span
            ><SiteIcon name="tick" />
          </li>
        </ul>
      </article>
      <article class="cell rv">
        <h3>{{ t('Kayıtların yalnızca sana açılır', 'Your entries open only to you') }}</h3>
        <p>
          {{
            t(
              'Bu kural yalnız uygulamada değil, veritabanının kendisinde.',
              'The rule is not only in the app but in the database itself.',
            )
          }}
        </p>
      </article>
      <article class="cell rv">
        <h3>{{ t('Verini al ya da sil', 'Take your data, or delete it') }}</h3>
        <p>
          {{
            t(
              'Hepsini tek dosya olarak indir. İstersen hesabınla birlikte tamamen sil.',
              'Download it all as one file, or delete it along with your account.',
            )
          }}
        </p>
      </article>
    </div>
    <div class="track" data-c="1" style="margin-top: 60px"></div>
  </section>

  <section id="install" class="sec mid">
    <TwoLines
      :first="t('Üç adımda', 'On your Home Screen')"
      :second="t('ana ekranında.', 'in three steps.')"
    />
    <div class="three__box">
      <div class="track" data-c="2" data-under></div>
      <ol class="three">
        <li v-for="({ name, what }, index) in STEPS" :key="index">
          <i>{{ index + 1 }}</i
          ><b>{{ t(...name) }}</b
          ><span>{{ t(...what) }}</span>
        </li>
      </ol>
    </div>
    <div class="gets rv">
      <article class="get">
        <header>
          <span class="get__os"><SiteIcon name="phone" /></span>
          <div>
            <h3>iPhone, iPad</h3>
            <p>Safari</p>
          </div>
        </header>
        <p>
          {{
            t(
              'Paylaş’a dokun, sonra “Ana Ekrana Ekle”. Bildirimler bundan sonra açılabilir.',
              'Tap Share, then “Add to Home Screen”. Reminders can be turned on after that.',
            )
          }}
        </p>
        <TryButton size="plain" />
      </article>
      <article class="get">
        <header>
          <span class="get__os"><SiteIcon name="laptop" /></span>
          <div>
            <h3>Android, Mac, Windows</h3>
            <p>Chrome, Edge</p>
          </div>
        </header>
        <p>
          {{
            t(
              'Tarayıcının sunduğu “Yükle”ye dokun. Hibi kendi penceresinde açılır.',
              'Choose “Install” when the browser offers it. Hibi opens in its own window.',
            )
          }}
        </p>
        <TryButton size="plain" />
      </article>
    </div>
  </section>
</template>
