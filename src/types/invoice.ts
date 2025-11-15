/**
 * TypeScript type definitions for parsed invoice data
 * Auto-generated from JSON schema - do not edit manually
 */

export interface AccountHolder {
  name: string
  address: string
  postalCode: string
  city: string
}

export interface Payment {
  bankAccount: string
  kid: string
  totalAmount: number
  minimumAmount: number
}

export interface Balance {
  previousBalance: number
  paymentsReceived: number
  newTransactions: number
  currentBalance: number
}

export interface CreditLimit {
  total: number
  used: number
  available: number
}

export interface Card {
  cardNumber: string
  cardHolder: string
  totalSpent?: number
}

export interface PaymentRecord {
  date: string
  description: string
  reference: string
  amount: number
}

export interface TransactionAmount {
  original?: {
    value: number
    currency: string
  }
  exchangeRate?: number
  nok: number
}

export interface Transaction {
  id: string
  cardNumber: string
  cardHolder: string
  purchaseDate: string
  postingDate: string
  merchant: string
  location: string
  category: string
  amount: TransactionAmount
  description: string
}

export interface Invoice {
  id: string
  accountNumber: string
  accountHolder: AccountHolder
  invoiceDate: string
  dueDate: string
  periodStart?: string
  periodEnd?: string
  payment: Payment
  balance: Balance
  creditLimit: CreditLimit
  interestRate: number
  cards: Card[]
  payments: PaymentRecord[]
  transactions: Transaction[]
}

export interface CardholderStats {
  transactionCount: number
  totalSpent: number
}

export interface Summary {
  totalInvoices: number
  totalTransactions: number
  dateRange: {
    earliest: string
    latest: string
  }
  totalSpent: number
  byCardholder: Record<string, CardholderStats>
  byCategory: Record<string, number>
  byMonth: Record<string, number>
  lastUpdated: string
}

// Category types
export type TransactionCategory =
  | 'groceries'
  | 'transport'
  | 'travel'
  | 'dining'
  | 'subscriptions'
  | 'fitness'
  | 'shopping'
  | 'pharmacy'
  | 'entertainment'
  | 'books'
  | 'luna'
  | 'uncategorized'

// Currency types
export type Currency = 'NOK' | 'DKK' | 'SEK' | 'EUR' | 'USD' | string
