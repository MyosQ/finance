/**
 * Category configuration
 * Loads category definitions from data/categories.json
 */

import type { TransactionCategory } from '@/types/invoice'
import categoriesData from '../../data/categories.json'

export interface CategoryConfig {
  label: string
  patterns: string[]
  color: string
  icon: string
}

export interface CategoriesConfig {
  categories: Record<string, CategoryConfig>
  categoryOrder: string[]
}

// Load and type the configuration
const config = categoriesData as CategoriesConfig

/**
 * Get all category configurations
 */
export function getCategories(): Record<string, CategoryConfig> {
  return config.categories
}

/**
 * Get configuration for a specific category
 */
export function getCategoryConfig(category: TransactionCategory): CategoryConfig {
  return config.categories[category] || config.categories.uncategorized
}

/**
 * Get the display label for a category
 */
export function getCategoryLabel(category: TransactionCategory): string {
  return getCategoryConfig(category).label
}

/**
 * Get the color name for a category
 */
export function getCategoryColor(category: TransactionCategory): string {
  return getCategoryConfig(category).color
}

/**
 * Explicit class mappings for each color
 * This ensures Tailwind sees all class names at compile time
 */
const categoryClassMap: Record<string, string> = {
  green: 'bg-green-50 dark:bg-green-900/30 text-green-900 dark:text-green-300',
  blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-300',
  cyan: 'bg-cyan-50 dark:bg-cyan-900/30 text-cyan-900 dark:text-cyan-300',
  orange: 'bg-orange-50 dark:bg-orange-900/30 text-orange-900 dark:text-orange-300',
  purple: 'bg-purple-50 dark:bg-purple-900/30 text-purple-900 dark:text-purple-300',
  red: 'bg-red-50 dark:bg-red-900/30 text-red-900 dark:text-red-300',
  pink: 'bg-pink-50 dark:bg-pink-900/30 text-pink-900 dark:text-pink-300',
  rose: 'bg-rose-50 dark:bg-rose-900/30 text-rose-900 dark:text-rose-300',
  teal: 'bg-teal-50 dark:bg-teal-900/30 text-teal-900 dark:text-teal-300',
  indigo: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-900 dark:text-indigo-300',
  amber: 'bg-amber-50 dark:bg-amber-900/30 text-amber-900 dark:text-amber-300',
  gray: 'bg-gray-50 dark:bg-gray-900/30 text-gray-900 dark:text-gray-300',
  slate: 'bg-slate-50 dark:bg-slate-900/30 text-slate-900 dark:text-slate-300',
}

/**
 * Get Tailwind CSS classes for a category badge
 */
export function getCategoryClasses(category: TransactionCategory): string {
  const color = getCategoryColor(category)
  return categoryClassMap[color] || categoryClassMap.slate
}

/**
 * Explicit class mappings for category icon backgrounds
 */
const categoryIconBgMap: Record<string, string> = {
  green: 'bg-green-100 dark:bg-green-900/20',
  blue: 'bg-blue-100 dark:bg-blue-900/20',
  cyan: 'bg-cyan-100 dark:bg-cyan-900/20',
  orange: 'bg-orange-100 dark:bg-orange-900/20',
  purple: 'bg-purple-100 dark:bg-purple-900/20',
  red: 'bg-red-100 dark:bg-red-900/20',
  pink: 'bg-pink-100 dark:bg-pink-900/20',
  rose: 'bg-rose-100 dark:bg-rose-900/20',
  teal: 'bg-teal-100 dark:bg-teal-900/20',
  indigo: 'bg-indigo-100 dark:bg-indigo-900/20',
  amber: 'bg-amber-100 dark:bg-amber-900/20',
  gray: 'bg-gray-100 dark:bg-gray-900/20',
  slate: 'bg-slate-100 dark:bg-slate-900/20',
}

/**
 * Get Tailwind CSS classes for category icon background
 */
export function getCategoryIconBgClasses(category: TransactionCategory): string {
  const color = getCategoryColor(category)
  return categoryIconBgMap[color] || categoryIconBgMap.slate
}

/**
 * Get chart color for a category (hex values for Chart.js)
 */
const chartColorMap: Record<string, { light: string; dark: string }> = {
  green: { light: '#10b981', dark: '#34d399' },
  blue: { light: '#3b82f6', dark: '#60a5fa' },
  cyan: { light: '#06b6d4', dark: '#22d3ee' },
  orange: { light: '#f97316', dark: '#fb923c' },
  purple: { light: '#a855f7', dark: '#c084fc' },
  red: { light: '#ef4444', dark: '#f87171' },
  pink: { light: '#ec4899', dark: '#f472b6' },
  rose: { light: '#f43f5e', dark: '#fb7185' },
  teal: { light: '#14b8a6', dark: '#2dd4bf' },
  indigo: { light: '#6366f1', dark: '#818cf8' },
  amber: { light: '#f59e0b', dark: '#fbbf24' },
  gray: { light: '#6b7280', dark: '#9ca3af' },
  slate: { light: '#64748b', dark: '#94a3b8' },
}

export function getCategoryChartColor(category: TransactionCategory, isDark = false): string {
  const colorName = getCategoryColor(category)
  const colors = chartColorMap[colorName] || chartColorMap.slate
  return isDark ? colors.dark : colors.light
}

/**
 * Get the canonical ordering of categories
 */
export function getCategoryOrder(): TransactionCategory[] {
  return config.categoryOrder as TransactionCategory[]
}

/**
 * Get all merchant patterns for a category
 */
export function getCategoryPatterns(category: TransactionCategory): string[] {
  return getCategoryConfig(category).patterns
}

/**
 * Export the full config for direct access
 */
export const categoriesConfig = config
