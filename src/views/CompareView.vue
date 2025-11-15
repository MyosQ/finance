<script setup lang="ts">
import { computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import Avatar from '@/components/common/Avatar.vue'
import LineChart from '@/components/charts/LineChart.vue'
import BarChart from '@/components/charts/BarChart.vue'
import { useTransactionsStore } from '@/stores/transactions'
import { formatCardholderName, formatCategory } from '@/utils/formatters'

const store = useTransactionsStore()

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const cardholders = computed(() => store.cardholderData)

// Monthly spending comparison
const monthlyLabels = computed(() =>
  store.monthlyByCardholder.map(d => {
    const [year, month] = d.month.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return date.toLocaleDateString('nb-NO', { month: 'short' })
  })
)

const monthlyDatasets = computed(() => {
  const cardholderNames = Object.keys(store.summary.byCardholder)
  const colors = [
    { border: 'rgb(59, 130, 246)', bg: 'rgba(59, 130, 246, 0.5)' }, // blue
    { border: 'rgb(236, 72, 153)', bg: 'rgba(236, 72, 153, 0.5)' }  // pink
  ]

  return cardholderNames.map((name, idx) => ({
    label: formatCardholderName(name),
    data: store.monthlyByCardholder.map(d => d[name] || 0),
    borderColor: colors[idx].border,
    backgroundColor: colors[idx].bg
  }))
})

// Category comparison
const categoryLabels = computed(() =>
  store.categoryByCardholder
    .map(d => formatCategory(d.category))
    .slice(0, 10) // Top 10 categories
)

const categoryDatasets = computed(() => {
  const cardholderNames = Object.keys(store.summary.byCardholder)
  const colors = ['rgb(59, 130, 246)', 'rgb(236, 72, 153)']

  return cardholderNames.map((name, idx) => ({
    label: formatCardholderName(name),
    data: store.categoryByCardholder.slice(0, 10).map(d => d[name] || 0),
    backgroundColor: colors[idx]
  }))
})

// Top merchants per cardholder
const topMerchants = computed(() =>
  cardholders.value.map(ch => ({
    name: ch.name,
    merchants: store.getTopMerchantsByCardholder(ch.name, 5)
  }))
)
</script>

<template>
  <DashboardLayout>
    <template #title>Cardholder Comparison</template>

    <!-- Stats Comparison -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div
        v-for="cardholder in cardholders"
        :key="cardholder.name"
        class="card"
      >
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
          <Avatar :cardholder="cardholder.name" size="medium" />
          <span>{{ formatCardholderName(cardholder.name) }}</span>
        </h3>

        <div class="space-y-4">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-300">Total Spent</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {{ formatCurrency(cardholder.totalSpent) }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-300">Transactions</p>
              <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {{ cardholder.transactionCount }}
              </p>
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-300">Avg per Month</p>
              <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {{ formatCurrency(cardholder.totalSpent / Object.keys(store.summary.byMonth).length) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Monthly Trend Comparison -->
    <div class="card mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Monthly Spending Comparison</h3>
      <div class="h-80">
        <LineChart
          :labels="monthlyLabels"
          :datasets="monthlyDatasets"
        />
      </div>
    </div>

    <!-- Category Comparison -->
    <div class="card mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Spending by Category</h3>
      <div class="h-96">
        <BarChart
          :labels="categoryLabels"
          :datasets="categoryDatasets"
        />
      </div>
    </div>

    <!-- Top Merchants -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="data in topMerchants"
        :key="data.name"
        class="card"
      >
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
          <Avatar :cardholder="data.name" size="medium" />
          <span>Top Merchants - {{ formatCardholderName(data.name) }}</span>
        </h3>

        <div class="space-y-3">
          <div
            v-for="(merchant, idx) in data.merchants"
            :key="merchant.merchant"
            class="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
          >
            <div class="flex items-center gap-3">
              <span class="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 text-sm font-medium text-gray-600 dark:text-gray-300">
                {{ idx + 1 }}
              </span>
              <span class="text-sm font-medium text-gray-900 dark:text-gray-100">
                {{ merchant.merchant }}
              </span>
            </div>
            <span class="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {{ formatCurrency(merchant.total) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>
