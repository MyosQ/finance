<script setup lang="ts">
import { computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatsCard from '@/components/dashboard/StatsCard.vue'
import CategoryBadge from '@/components/dashboard/CategoryBadge.vue'
import Avatar from '@/components/common/Avatar.vue'
import LineChart from '@/components/charts/LineChart.vue'
import PieChart from '@/components/charts/PieChart.vue'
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

const monthLabels = computed(() =>
  store.monthlyData.map(d => {
    const [year, month] = d.month.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return date.toLocaleDateString('nb-NO', { month: 'short', year: 'numeric' })
  })
)

const monthValues = computed(() =>
  store.monthlyData.map(d => d.amount)
)

const categoryLabels = computed(() =>
  store.categoryData.map(d => formatCategory(d.category))
)

const categoryValues = computed(() =>
  store.categoryData.map(d => d.amount)
)
</script>

<template>
  <DashboardLayout>
    <template #title>Overview</template>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <StatsCard
        title="Total Spent"
        :value="formatCurrency(store.summary.totalSpent)"
      />
      <StatsCard
        title="Transactions"
        :value="store.summary.totalTransactions"
      />
      <StatsCard
        v-if="store.topCategory"
        title="Top Category"
        :value="formatCategory(store.topCategory[0])"
        :subtitle="formatCurrency(store.topCategory[1])"
      />
    </div>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Spending Trend -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Spending Trend</h3>
        <div class="h-80">
          <LineChart
            :labels="monthLabels"
            :datasets="[{
              label: 'Monthly Spending',
              data: monthValues,
              borderColor: 'rgb(59, 130, 246)',
              backgroundColor: 'rgba(59, 130, 246, 0.5)'
            }]"
          />
        </div>
      </div>

      <!-- Category Breakdown -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Category Breakdown</h3>
        <div class="h-80">
          <PieChart
            :labels="categoryLabels"
            :data="categoryValues"
          />
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Transactions</h3>
        <router-link to="/transactions" class="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          View all →
        </router-link>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead>
            <tr>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Date
              </th>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Merchant
              </th>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Category
              </th>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Cardholder
              </th>
              <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Amount
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="transaction in store.recentTransactions" :key="transaction.id" class="hover:bg-gray-50 dark:hover:bg-gray-700 focus-within:bg-gray-50 dark:focus-within:bg-gray-700">
              <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 whitespace-nowrap">
                {{ new Date(transaction.purchaseDate).toLocaleDateString('nb-NO') }}
              </td>
              <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                {{ transaction.merchant }}
              </td>
              <td class="px-4 py-3 text-sm">
                <CategoryBadge :category="transaction.category" />
              </td>
              <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                <div class="inline-flex items-center gap-2">
                  <Avatar :cardholder="transaction.cardHolder" size="small" />
                  <span>{{ formatCardholderName(transaction.cardHolder) }}</span>
                </div>
              </td>
              <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 text-right whitespace-nowrap font-medium">
                {{ formatCurrency(transaction.amount.nok) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </DashboardLayout>
</template>
