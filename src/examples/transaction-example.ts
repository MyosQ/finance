/**
 * Example: How to use parsed invoice data in Vue components
 */

import type { Transaction, Summary } from '@/types/invoice'

// Import the JSON data
import transactionsData from '../../data/transactions.json'
import summaryData from '../../data/summary.json'

// Type-safe access to data
const transactions = transactionsData as Transaction[]
const summary = summaryData as Summary

// Example 1: Filter transactions by cardholder
export function getTransactionsByCardholder(cardHolder: string): Transaction[] {
  return transactions.filter(t => t.cardHolder === cardHolder)
}

// Example 2: Get transactions for a specific category
export function getTransactionsByCategory(category: string): Transaction[] {
  return transactions.filter(t => t.category === category)
}

// Example 3: Get transactions in a date range
export function getTransactionsInRange(startDate: string, endDate: string): Transaction[] {
  return transactions.filter(t =>
    t.purchaseDate >= startDate && t.purchaseDate <= endDate
  )
}

// Example 4: Calculate total spending for a month
export function getMonthlyTotal(yearMonth: string): number {
  return summary.byMonth[yearMonth] || 0
}

// Example 5: Get top merchants by spending
export function getTopMerchants(limit: number = 10): Array<{ merchant: string, total: number }> {
  const merchantTotals = new Map<string, number>()

  transactions.forEach(t => {
    const current = merchantTotals.get(t.merchant) || 0
    merchantTotals.set(t.merchant, current + t.amount.nok)
  })

  return Array.from(merchantTotals.entries())
    .map(([merchant, total]) => ({ merchant, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, limit)
}

// Example 6: Get spending by category
export function getCategoryBreakdown(): Record<string, number> {
  return summary.byCategory
}

// Example 7: Format currency
export function formatNOK(amount: number): string {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK'
  }).format(amount)
}

// Example 8: Get recent transactions
export function getRecentTransactions(limit: number = 20): Transaction[] {
  return [...transactions]
    .sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate))
    .slice(0, limit)
}
