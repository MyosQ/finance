<script setup lang="ts">
import { computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import CategoryBadge from '@/components/dashboard/CategoryBadge.vue'
import BarChart from '@/components/charts/BarChart.vue'
import { useTransactionsStore } from '@/stores/transactions'
import { formatCategory } from '@/utils/formatters'
import { getCategoryChartColor } from '@/config/categories'
import type { TransactionCategory } from '@/types/invoice'

const store = useTransactionsStore()

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const categoryStats = computed(() =>
  store.categoryData.map(cat => {
    const transactions = store.transactions.filter(t => t.category === cat.category)
    const avgAmount = transactions.length > 0 ? cat.amount / transactions.length : 0
    const percentage = (cat.amount / store.summary.totalSpent) * 100

    return {
      ...cat,
      count: transactions.length,
      avgAmount,
      percentage
    }
  })
)

const barChartLabels = computed(() =>
  categoryStats.value.map(c => formatCategory(c.category))
)

const barChartData = computed(() =>
  categoryStats.value.map(c => c.amount)
)

const categoryColors = computed(() =>
  categoryStats.value.map(c => getCategoryChartColor(c.category as TransactionCategory))
)
</script>

<template>
  <DashboardLayout>
    <template #title>Categories</template>

    <!-- Chart -->
    <div class="card mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Spending by Category</h3>
      <div class="h-96">
        <BarChart
          :labels="barChartLabels"
          :datasets="[{
            label: 'Amount Spent',
            data: barChartData,
            backgroundColor: categoryColors
          }]"
          horizontal
        />
      </div>
    </div>

    <!-- Category Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="category in categoryStats"
        :key="category.category"
        class="card"
      >
        <div class="flex items-start justify-between mb-3">
          <CategoryBadge :category="category.category" />
          <span class="text-sm font-medium text-gray-600 dark:text-gray-300">
            {{ category.percentage.toFixed(1) }}%
          </span>
        </div>

        <div class="space-y-2">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-300">Total Spent</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {{ formatCurrency(category.amount) }}
            </p>
          </div>

          <div class="pt-3 border-t border-gray-200 dark:border-gray-700">
            <p class="text-xs text-gray-600 dark:text-gray-300">Transactions</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {{ category.count }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>
