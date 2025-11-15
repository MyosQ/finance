<script setup lang="ts">
import { computed } from 'vue'
import Avatar from '@/components/common/Avatar.vue'
import { formatCurrency, formatCardholderName } from '@/utils/formatters'
import { useTransactionsStore } from '@/stores/transactions'

interface Props {
  cardholder: string
}

const props = defineProps<Props>()
const store = useTransactionsStore()

const cardholderData = computed(() =>
  store.cardholderData.find(ch => ch.name === props.cardholder)
)

const totalSpent = computed(() => cardholderData.value?.totalSpent || 0)
const transactionCount = computed(() => cardholderData.value?.transactionCount || 0)
const avgPerMonth = computed(() => {
  const monthCount = Object.keys(store.summary.byMonth).length
  return monthCount > 0 ? totalSpent.value / monthCount : 0
})

const topCategories = computed(() => {
  return store.categoryByCardholder
    .filter(cat => cat.category !== 'uncategorized')
    .map(cat => ({
      category: cat.category,
      amount: cat[props.cardholder] || 0
    }))
    .filter(cat => cat.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3)
})

const topMerchants = computed(() =>
  store.getTopMerchantsByCardholder(props.cardholder, 5)
)

const isFrej = computed(() => props.cardholder === 'FREJ SUNDQVIST')
const isLaurapop = computed(() => props.cardholder === 'LAURA SCHRATT')

const personality = computed(() => {
  const top = topCategories.value[0]?.category

  if (isFrej.value) {
    return {
      archetype: 'The Practical Tech Enthusiast',
      strengths: [
        'Analytical shopper with thoughtful purchasing decisions',
        'Fitness-focused with regular gym investments',
        'Tech-savvy with digital service management',
        'Balanced budget across categories'
      ],
      weaknesses: [
        'Gadget temptation - can\'t resist new tech toys',
        'Subscription creep tendencies',
        'Impulse book purchases'
      ]
    }
  } else {
    return {
      archetype: 'The Adorable Adventure Seeker',
      strengths: [
        'Life experience collector - invests in travel and memories',
        'Caring caretaker who feeds the household',
        'Social butterfly with dining and entertainment',
        'Self-care queen with wellness investments',
        '✨ Absolutely adorable - just the cutest ✨'
      ],
      weaknesses: [
        'Spontaneous spender - hard to resist cute items',
        'Shopping therapy enthusiast',
        'FOMO traveler - can\'t miss adventures',
        'Luna spoiler - the cat gets everything'
      ]
    }
  }
})

const cardBorderColor = computed(() =>
  isFrej.value ? 'border-blue-300 dark:border-blue-700' : 'border-pink-300 dark:border-pink-700'
)

const cutenessClass = computed(() =>
  isLaurapop.value ? 'profile-card-cute' : ''
)
</script>

<template>
  <div
    :class="[
      'card relative transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
      cardBorderColor,
      cutenessClass,
      'border-2'
    ]"
  >
    <!-- Cuteness Badge for Laurapop -->
    <div
      v-if="isLaurapop"
      class="absolute -top-3 -right-3 bg-gradient-to-r from-pink-400 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse z-10"
    >
      ⭐ Extra Cute ⭐
    </div>

    <!-- Avatar -->
    <div class="flex justify-center mb-6">
      <Avatar :cardholder="cardholder" size="xlarge" :hover="true" />
    </div>

    <!-- Name & Archetype -->
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        {{ formatCardholderName(cardholder) }}
      </h2>
      <p class="text-lg text-gray-600 dark:text-gray-300 italic">
        {{ personality.archetype }}
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div class="text-center">
        <p class="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
        <p class="text-lg font-bold text-gray-900 dark:text-gray-100">
          {{ formatCurrency(totalSpent) }}
        </p>
      </div>
      <div class="text-center">
        <p class="text-sm text-gray-600 dark:text-gray-400">Transactions</p>
        <p class="text-lg font-bold text-gray-900 dark:text-gray-100">
          {{ transactionCount }}
        </p>
      </div>
      <div class="text-center">
        <p class="text-sm text-gray-600 dark:text-gray-400">Avg/Month</p>
        <p class="text-lg font-bold text-gray-900 dark:text-gray-100">
          {{ formatCurrency(avgPerMonth) }}
        </p>
      </div>
    </div>

    <!-- Top Categories -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
        Top Spending
      </h3>
      <div class="space-y-2">
        <div
          v-for="cat in topCategories"
          :key="cat.category"
          class="flex items-center justify-between"
        >
          <span class="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
            {{ cat.category.replace('_', ' ') }}
          </span>
          <span class="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {{ formatCurrency(cat.amount) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Strengths -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
        <span>💪</span>
        <span>Strengths</span>
      </h3>
      <ul class="space-y-2">
        <li
          v-for="(strength, index) in personality.strengths"
          :key="index"
          class="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2"
        >
          <span class="text-green-500 mt-0.5">✓</span>
          <span>{{ strength }}</span>
        </li>
      </ul>
    </div>

    <!-- Weaknesses -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2">
        <span>😅</span>
        <span>Weaknesses</span>
      </h3>
      <ul class="space-y-2">
        <li
          v-for="(weakness, index) in personality.weaknesses"
          :key="index"
          class="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2"
        >
          <span class="text-orange-500 mt-0.5">!</span>
          <span>{{ weakness }}</span>
        </li>
      </ul>
    </div>

    <!-- Top Merchants -->
    <div>
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
        Favorite Shops
      </h3>
      <div class="space-y-2">
        <div
          v-for="(merchant, index) in topMerchants"
          :key="merchant.merchant"
          class="flex items-center justify-between text-sm"
        >
          <div class="flex items-center gap-2">
            <span class="flex items-center justify-center w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300">
              {{ index + 1 }}
            </span>
            <span class="font-medium text-gray-700 dark:text-gray-300">
              {{ merchant.merchant }}
            </span>
          </div>
          <span class="text-gray-600 dark:text-gray-400">
            {{ formatCurrency(merchant.total) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-card-cute {
  background: linear-gradient(135deg, rgba(255, 192, 203, 0.05) 0%, rgba(255, 228, 225, 0.05) 100%);
}

@keyframes sparkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
