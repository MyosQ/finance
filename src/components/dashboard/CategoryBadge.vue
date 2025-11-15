<script setup lang="ts">
import type { TransactionCategory } from '@/types/invoice'
import { formatCategory } from '@/utils/formatters'
import { getCategoryClasses } from '@/config/categories'

interface Props {
  category: TransactionCategory | string
}

defineProps<Props>()
</script>

<template>
  <span
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      getCategoryClasses(category as TransactionCategory)
    ]"
  >
    {{ formatCategory(category) }}
  </span>
</template>
