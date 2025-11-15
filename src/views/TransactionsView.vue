<script setup lang="ts">
import { ref, computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import CategoryBadge from '@/components/dashboard/CategoryBadge.vue'
import Avatar from '@/components/common/Avatar.vue'
import { useTransactionsStore } from '@/stores/transactions'
import { formatCardholderName, formatLocation, getCountryFlag, formatCategory } from '@/utils/formatters'
import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/vue/24/outline'

const store = useTransactionsStore()

const searchQuery = ref('')
const selectedCategory = ref<string | null>(null)
const selectedCardholder = ref<string | null>(null)
const currentPage = ref(1)
const itemsPerPage = 100

const filteredByFilters = computed(() => {
  let filtered = store.transactions

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(t =>
      t.merchant.toLowerCase().includes(query) ||
      t.location.toLowerCase().includes(query)
    )
  }

  if (selectedCategory.value) {
    filtered = filtered.filter(t => t.category === selectedCategory.value)
  }

  if (selectedCardholder.value) {
    filtered = filtered.filter(t => t.cardHolder === selectedCardholder.value)
  }

  return filtered.sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate))
})

const totalPages = computed(() =>
  Math.ceil(filteredByFilters.value.length / itemsPerPage)
)

const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredByFilters.value.slice(start, end)
})

const totalFiltered = computed(() => filteredByFilters.value.length)

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK'
  }).format(amount)
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = null
  selectedCardholder.value = null
  currentPage.value = 1
}

const hasFilters = computed(() =>
  searchQuery.value || selectedCategory.value || selectedCardholder.value
)
</script>

<template>
  <DashboardLayout>
    <template #title>Transactions</template>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="flex flex-col lg:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1">
          <label for="search" class="sr-only">Search transactions</label>
          <div class="relative">
            <MagnifyingGlassIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" aria-hidden="true" />
            <input
              id="search"
              v-model="searchQuery"
              type="text"
              placeholder="Search by merchant or location..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 min-h-[44px]"
            />
          </div>
        </div>

        <!-- Category Filter -->
        <div class="w-full lg:w-48">
          <label for="category" class="sr-only">Filter by category</label>
          <div class="relative">
            <FunnelIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" aria-hidden="true" />
            <select
              id="category"
              v-model="selectedCategory"
              class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent appearance-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[44px]"
            >
              <option :value="null">All Categories</option>
              <option v-for="category in store.categories" :key="category" :value="category">
                {{ formatCategory(category) }}
              </option>
            </select>
          </div>
        </div>

        <!-- Cardholder Filter -->
        <div class="w-full lg:w-48">
          <label for="cardholder" class="sr-only">Filter by cardholder</label>
          <select
            id="cardholder"
            v-model="selectedCardholder"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent appearance-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[44px]"
          >
            <option :value="null">All Cardholders</option>
            <option v-for="holder in store.cardholders" :key="holder" :value="holder">
              {{ formatCardholderName(holder) }}
            </option>
          </select>
        </div>

        <!-- Clear Filters -->
        <button
          v-if="hasFilters"
          @click="clearFilters"
          class="btn-secondary whitespace-nowrap"
          aria-label="Clear all filters"
        >
          <XMarkIcon class="w-5 h-5 inline-block mr-1" aria-hidden="true" />
          Clear
        </button>
      </div>

      <div class="mt-3 text-sm text-gray-600 dark:text-gray-300">
        Showing {{ totalFiltered }} of {{ store.transactions.length }} transactions
      </div>
    </div>

    <!-- Transactions Table -->
    <div class="card overflow-hidden p-0">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead class="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Date
              </th>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Merchant
              </th>
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Location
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
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="transaction in paginatedTransactions" :key="transaction.id" class="hover:bg-gray-50 dark:hover:bg-gray-700 focus-within:bg-gray-50 dark:focus-within:bg-gray-700">
              <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 whitespace-nowrap">
                {{ new Date(transaction.purchaseDate).toLocaleDateString('nb-NO') }}
              </td>
              <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                <div class="font-medium">{{ transaction.merchant }}</div>
                <div v-if="transaction.description" class="text-xs text-gray-500 dark:text-gray-300 mt-0.5">
                  {{ transaction.description }}
                </div>
              </td>
              <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                <span class="inline-flex items-center gap-1.5">
                  <span>{{ getCountryFlag(transaction.location) }}</span>
                  <span>{{ formatLocation(transaction.location) }}</span>
                </span>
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
              <td class="px-4 py-3 text-sm text-right whitespace-nowrap">
                <div class="font-medium text-gray-900 dark:text-gray-100">
                  {{ formatCurrency(transaction.amount.nok) }}
                </div>
                <div v-if="transaction.amount.original" class="text-xs text-gray-500 dark:text-gray-300">
                  {{ transaction.amount.original.value }} {{ transaction.amount.original.currency }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between gap-4">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            :aria-label="`Go to previous page (page ${currentPage - 1})`"
            class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed min-h-[44px]"
          >
            Previous
          </button>
          <span class="text-sm text-gray-600 dark:text-gray-300" aria-live="polite" aria-atomic="true">
            Page {{ currentPage }} of {{ totalPages }}
          </span>
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            :aria-label="`Go to next page (page ${currentPage + 1})`"
            class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed min-h-[44px]"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>
