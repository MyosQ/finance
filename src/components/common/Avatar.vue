<script setup lang="ts">
interface Props {
  cardholder: string
  size?: 'small' | 'medium' | 'large' | 'xlarge'
  hover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'small',
  hover: false
})

const sizeClasses = {
  small: 'w-5 h-5',
  medium: 'w-8 h-8',
  large: 'w-12 h-12',
  xlarge: 'w-32 h-32'
}

const hoverClass = props.hover ? 'transition-transform duration-300 hover:scale-110' : ''

const isFrej = props.cardholder === 'FREJ SUNDQVIST'
const isLaurapop = props.cardholder === 'LAURA SCHRATT'
</script>

<template>
  <div :class="['inline-flex items-center justify-center flex-shrink-0', sizeClasses[size], hoverClass]">
    <!-- Frej Avatar (Cute nerdy guy with glasses) -->
    <svg v-if="isFrej" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
      <!-- Background circle -->
      <circle cx="16" cy="16" r="16" :fill="'var(--avatar-frej-bg)'"/>

      <!-- Head (bigger and rounder) -->
      <circle cx="16" cy="15" r="9" :fill="'var(--avatar-frej-face)'"/>

      <!-- Hair (messy and fun) -->
      <path d="M16 6 C 11 6, 7 9, 7 12 L 7 15 Q 7 13, 9 11 Q 11 10, 13 11 Q 15 9, 16 8 Q 17 9, 19 11 Q 21 10, 23 11 Q 25 13, 25 15 L 25 12 C 25 9, 21 6, 16 6 Z" :fill="'var(--avatar-frej-hair)'"/>

      <!-- Glasses -->
      <circle cx="12" cy="15" r="2.5" fill="none" :stroke="'var(--avatar-frej-hair)'" stroke-width="0.8"/>
      <circle cx="20" cy="15" r="2.5" fill="none" :stroke="'var(--avatar-frej-hair)'" stroke-width="0.8"/>
      <line x1="14.5" y1="15" x2="17.5" y2="15" :stroke="'var(--avatar-frej-hair)'" stroke-width="0.8"/>

      <!-- Eyes (big and cute behind glasses) -->
      <circle cx="12" cy="14.5" r="1.2" :fill="'var(--avatar-frej-hair)'"/>
      <circle cx="20" cy="14.5" r="1.2" :fill="'var(--avatar-frej-hair)'"/>
      <!-- Eye sparkles -->
      <circle cx="12.5" cy="14" r="0.4" fill="white"/>
      <circle cx="20.5" cy="14" r="0.4" fill="white"/>

      <!-- Big friendly smile -->
      <path d="M 11 18 Q 16 21, 21 18" :stroke="'var(--avatar-frej-hair)'" stroke-width="1" fill="none" stroke-linecap="round"/>

      <!-- Shoulders -->
      <path d="M 6 28 C 6 28, 8 24, 16 24 C 24 24, 26 28, 26 28 L 26 32 L 6 32 Z" :fill="'var(--avatar-frej-body)'"/>
    </svg>

    <!-- Laurapop Avatar (Cute girl with ponytail) -->
    <svg v-else-if="isLaurapop" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
      <!-- Background circle -->
      <circle cx="16" cy="16" r="16" :fill="'var(--avatar-laura-bg)'"/>

      <!-- Head (bigger and rounder) -->
      <circle cx="16" cy="15" r="9" :fill="'var(--avatar-laura-face)'"/>

      <!-- Ponytail (cute and bouncy) -->
      <ellipse cx="4" cy="14" rx="3" ry="5" :fill="'var(--avatar-laura-hair)'"/>
      <ellipse cx="28" cy="14" rx="3" ry="5" :fill="'var(--avatar-laura-hair)'"/>

      <!-- Hair (with bangs) -->
      <path d="M16 6 C 11 6, 6 9, 6 13 L 6 16 Q 7 14, 10 13 Q 13 11, 16 12 Q 19 11, 22 13 Q 25 14, 26 16 L 26 13 C 26 9, 21 6, 16 6 Z" :fill="'var(--avatar-laura-hair)'"/>

      <!-- Eyes (big and sparkling) -->
      <circle cx="12" cy="14.5" r="1.5" :fill="'var(--avatar-laura-hair)'"/>
      <circle cx="20" cy="14.5" r="1.5" :fill="'var(--avatar-laura-hair)'"/>
      <!-- Eye sparkles (bigger for extra cuteness) -->
      <circle cx="12.6" cy="13.8" r="0.5" fill="white"/>
      <circle cx="20.6" cy="13.8" r="0.5" fill="white"/>
      <circle cx="11.5" cy="15" r="0.3" fill="white"/>
      <circle cx="19.5" cy="15" r="0.3" fill="white"/>

      <!-- Rosy cheeks -->
      <circle cx="9" cy="17" r="1.5" :fill="'var(--avatar-laura-hair)'" opacity="0.3"/>
      <circle cx="23" cy="17" r="1.5" :fill="'var(--avatar-laura-hair)'" opacity="0.3"/>

      <!-- Sweet smile -->
      <path d="M 11 19 Q 16 22, 21 19" :stroke="'var(--avatar-laura-hair)'" stroke-width="1" fill="none" stroke-linecap="round"/>

      <!-- Shoulders -->
      <path d="M 6 28 C 6 28, 8 24, 16 24 C 24 24, 26 28, 26 28 L 26 32 L 6 32 Z" :fill="'var(--avatar-laura-body)'"/>
    </svg>

    <!-- Fallback for unknown cardholder (friendly mystery person) -->
    <svg v-else viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
      <circle cx="16" cy="16" r="16" class="fill-gray-400 dark:fill-gray-600"/>
      <!-- Head -->
      <circle cx="16" cy="15" r="8" class="fill-gray-100 dark:fill-gray-300"/>
      <!-- Eyes (curious look) -->
      <circle cx="12.5" cy="14" r="1.2" class="fill-gray-600 dark:fill-gray-700"/>
      <circle cx="19.5" cy="14" r="1.2" class="fill-gray-600 dark:fill-gray-700"/>
      <!-- Sparkles -->
      <circle cx="13" cy="13.5" r="0.4" fill="white"/>
      <circle cx="20" cy="13.5" r="0.4" fill="white"/>
      <!-- Friendly smile -->
      <path d="M 12 18 Q 16 20, 20 18" stroke="currentColor" stroke-width="1" fill="none" stroke-linecap="round" class="stroke-gray-600 dark:stroke-gray-700"/>
      <!-- Shoulders -->
      <path d="M 6 28 C 6 28, 8 24, 16 24 C 24 24, 26 28, 26 28 L 26 32 L 6 32 Z" class="fill-gray-300 dark:fill-gray-500"/>
    </svg>
  </div>
</template>
