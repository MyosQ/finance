<script setup lang="ts">
import { ref, computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import CategoryBadge from '@/components/dashboard/CategoryBadge.vue'
import { getCategories, getCategoryOrder, getCategoryIconBgClasses } from '@/config/categories'
import type { TransactionCategory } from '@/types/invoice'

const searchQuery = ref('')

const categories = getCategories()
const categoryOrder = getCategoryOrder()

// Filter categories based on search query
const filteredCategories = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  if (!query) {
    return categoryOrder
  }

  return categoryOrder.filter(key => {
    const config = categories[key]
    const label = config.label.toLowerCase()
    const patternsString = config.patterns.join(' ').toLowerCase()

    return label.includes(query) ||
           key.includes(query) ||
           patternsString.includes(query)
  })
})

// Get total pattern count
const totalPatterns = computed(() => {
  return Object.values(categories).reduce((sum, cat) => sum + cat.patterns.length, 0)
})
</script>

<template>
  <DashboardLayout>
    <template #title>Category Mappings</template>

    <!-- Header with stats and search -->
    <div class="card mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Merchant Pattern Mappings
          </h2>
          <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
            {{ Object.keys(categories).length }} categories with {{ totalPatterns }} merchant patterns
          </p>
        </div>

        <!-- Search input -->
        <div class="w-full sm:w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search categories or patterns..."
            class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          />
        </div>
      </div>
    </div>

    <!-- No results message -->
    <div v-if="filteredCategories.length === 0" class="card text-center py-12">
      <p class="text-gray-600 dark:text-gray-300">
        No categories or patterns match your search.
      </p>
    </div>

    <!-- Category mappings grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="categoryKey in filteredCategories"
        :key="categoryKey"
        class="card"
      >
        <div class="flex items-start justify-between mb-4">
          <div>
            <CategoryBadge :category="categoryKey as TransactionCategory" />
            <p class="text-xs text-gray-500 dark:text-gray-300 mt-2">
              {{ categories[categoryKey].patterns.length }} patterns
            </p>
          </div>
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
            :class="getCategoryIconBgClasses(categoryKey as TransactionCategory)"
          >
            {{ getCategoryIcon(categories[categoryKey].icon) }}
          </div>
        </div>

        <!-- Patterns list -->
        <div class="space-y-2">
          <h4 class="text-sm font-medium text-gray-700 dark:text-gray-300">
            Merchant Patterns
          </h4>

          <div
            v-if="categories[categoryKey].patterns.length > 0"
            class="flex flex-wrap gap-2"
          >
            <span
              v-for="pattern in categories[categoryKey].patterns"
              :key="pattern"
              class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
            >
              {{ pattern }}
            </span>
          </div>

          <div v-else class="text-sm text-gray-500 dark:text-gray-300 italic">
            No patterns (default/fallback category)
          </div>
        </div>

        <!-- Pattern explanation -->
        <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p class="text-xs text-gray-600 dark:text-gray-300">
            Transactions containing these keywords in the merchant name will be categorized as
            <span class="font-medium">{{ categories[categoryKey].label }}</span>.
          </p>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script lang="ts">
// Helper function to map icon names to emojis
function getCategoryIcon(iconName: string): string {
  const iconMap: Record<string, string> = {
    'shopping-cart': '🛒',
    'car': '🚗',
    'plane': '✈️',
    'utensils': '🍽️',
    'repeat': '🔄',
    'dumbbell': '💪',
    'shopping-bag': '🛍️',
    'heart-pulse': '💊',
    'gamepad': '🎮',
    'book': '📚',
    'wrench': '🔧',
    'heart': '❤️',
    'question': '❓'
  }
  return iconMap[iconName] || '📁'
}
</script>
