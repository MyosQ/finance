import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Transaction, Summary } from '@/types/invoice'

// Import JSON data
import transactionsData from '../../data/transactions.json'
import summaryData from '../../data/summary.json'

export const useTransactionsStore = defineStore('transactions', () => {
  // State
  const transactions = ref<Transaction[]>(transactionsData as Transaction[])
  const summary = ref<Summary>(summaryData as Summary)
  const searchQuery = ref('')
  const selectedCategory = ref<string | null>(null)
  const selectedCardholder = ref<string | null>(null)
  const dateRange = ref<{ start: string | null; end: string | null }>({
    start: null,
    end: null
  })

  // Getters
  const filteredTransactions = computed(() => {
    let filtered = transactions.value

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(t =>
        t.merchant.toLowerCase().includes(query) ||
        t.location.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (selectedCategory.value) {
      filtered = filtered.filter(t => t.category === selectedCategory.value)
    }

    // Cardholder filter
    if (selectedCardholder.value) {
      filtered = filtered.filter(t => t.cardHolder === selectedCardholder.value)
    }

    // Date range filter
    if (dateRange.value.start) {
      filtered = filtered.filter(t => t.purchaseDate >= dateRange.value.start!)
    }
    if (dateRange.value.end) {
      filtered = filtered.filter(t => t.purchaseDate <= dateRange.value.end!)
    }

    return filtered
  })

  const totalTransactions = computed(() => filteredTransactions.value.length)

  const totalSpent = computed(() =>
    filteredTransactions.value.reduce((sum, t) => sum + t.amount.nok, 0)
  )

  const averageTransaction = computed(() =>
    totalTransactions.value > 0 ? totalSpent.value / totalTransactions.value : 0
  )

  const categories = computed(() =>
    Object.keys(summary.value.byCategory).sort()
  )

  const cardholders = computed(() =>
    Object.keys(summary.value.byCardholder).sort()
  )

  const topCategory = computed(() => {
    const entries = Object.entries(summary.value.byCategory)
    if (entries.length === 0) return null
    return entries.reduce((max, entry) =>
      entry[1] > max[1] ? entry : max
    )
  })

  const monthlyData = computed(() =>
    Object.entries(summary.value.byMonth)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({
        month,
        amount
      }))
  )

  const categoryData = computed(() =>
    Object.entries(summary.value.byCategory)
      .map(([category, amount]) => ({
        category,
        amount
      }))
      .sort((a, b) => b.amount - a.amount)
  )

  const cardholderData = computed(() =>
    Object.entries(summary.value.byCardholder).map(([name, stats]) => ({
      name,
      transactionCount: stats.transactionCount,
      totalSpent: stats.totalSpent
    }))
  )

  const recentTransactions = computed(() =>
    [...transactions.value]
      .sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate))
      .slice(0, 10)
  )

  // Monthly spending by cardholder (for comparison chart)
  const monthlyByCardholder = computed(() => {
    const months = Object.keys(summary.value.byMonth).sort()
    const cardholderNames = Object.keys(summary.value.byCardholder)

    return months.map(month => {
      const monthTransactions = transactions.value.filter(
        t => t.purchaseDate.startsWith(month)
      )

      const data: Record<string, number> = { month }
      cardholderNames.forEach(name => {
        data[name] = monthTransactions
          .filter(t => t.cardHolder === name)
          .reduce((sum, t) => sum + t.amount.nok, 0)
      })

      return data
    })
  })

  // Category spending by cardholder (for comparison)
  const categoryByCardholder = computed(() => {
    const categoryNames = Object.keys(summary.value.byCategory)
    const cardholderNames = Object.keys(summary.value.byCardholder)

    return categoryNames.map(category => {
      const data: Record<string, number> = { category }
      cardholderNames.forEach(name => {
        data[name] = transactions.value
          .filter(t => t.category === category && t.cardHolder === name)
          .reduce((sum, t) => sum + t.amount.nok, 0)
      })

      return data
    })
  })

  // Top merchants
  const topMerchants = computed(() => {
    const merchantTotals = new Map<string, number>()

    filteredTransactions.value.forEach(t => {
      const current = merchantTotals.get(t.merchant) || 0
      merchantTotals.set(t.merchant, current + t.amount.nok)
    })

    return Array.from(merchantTotals.entries())
      .map(([merchant, total]) => ({ merchant, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10)
  })

  // Top merchants by cardholder
  function getTopMerchantsByCardholder(cardholder: string, limit: number = 5) {
    const merchantTotals = new Map<string, number>()

    transactions.value
      .filter(t => t.cardHolder === cardholder)
      .forEach(t => {
        const current = merchantTotals.get(t.merchant) || 0
        merchantTotals.set(t.merchant, current + t.amount.nok)
      })

    return Array.from(merchantTotals.entries())
      .map(([merchant, total]) => ({ merchant, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit)
  }

  // Actions
  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function setCategory(category: string | null) {
    selectedCategory.value = category
  }

  function setCardholder(cardholder: string | null) {
    selectedCardholder.value = cardholder
  }

  function setDateRange(start: string | null, end: string | null) {
    dateRange.value = { start, end }
  }

  function clearFilters() {
    searchQuery.value = ''
    selectedCategory.value = null
    selectedCardholder.value = null
    dateRange.value = { start: null, end: null }
  }

  return {
    // State
    transactions,
    summary,
    searchQuery,
    selectedCategory,
    selectedCardholder,
    dateRange,

    // Getters
    filteredTransactions,
    totalTransactions,
    totalSpent,
    averageTransaction,
    categories,
    cardholders,
    topCategory,
    monthlyData,
    categoryData,
    cardholderData,
    recentTransactions,
    monthlyByCardholder,
    categoryByCardholder,
    topMerchants,

    // Actions
    setSearchQuery,
    setCategory,
    setCardholder,
    setDateRange,
    clearFilters,
    getTopMerchantsByCardholder
  }
})
