<!-- The mark, drawn once: 日, "day", on a glass square. Every LogoMark refers to it. -->
<template>
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <defs>
      <radialGradient id="tg" cx=".32" cy=".2" r=".95">
        <stop class="t-hi" />
        <stop class="t-mid" offset=".45" />
        <stop class="t-lo" offset="1" />
      </radialGradient>
      <radialGradient id="tw" cx=".4" cy=".3" r=".9">
        <stop offset=".5" stop-color="#fff" />
        <stop offset="1" stop-color="#d5e2ea" />
      </radialGradient>
      <g id="mark">
        <path
          d="M33 8H67C85 8 94 17 94 35V69C94 87 85 96 67 96H33C15 96 6 87 6 69V35C6 17 15 8 33 8z"
          fill="url(#tg)"
        />
        <path
          class="t-sheen"
          d="M12 66C13 84 20 91.5 37 91.5H63C80 91.5 87 84 88 66C84 79 77 84.5 62 84.5H38C23 84.5 16 79 12 66z"
        />
        <rect x="25" y="31" width="51" height="51" rx="16.5" fill="url(#tw)" />
        <path class="t-kanji" d="M40.5 43.5H60.5V69.5H40.5zM40.5 56.5H60.5" />
        <path
          d="M13.5 45V37C13.5 23 20 15.5 35 15"
          fill="none"
          stroke="#fff"
          stroke-width="4.5"
          stroke-linecap="round"
          opacity=".82"
        />
        <circle cx="13.7" cy="54" r="2.2" fill="#fff" opacity=".7" />
      </g>
    </defs>
  </svg>
</template>
