<script setup lang="ts">
import { computed } from 'vue'
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions
} from 'chart.js'
import { useDarkMode } from '@/composables/useDarkMode'

ChartJS.register(ArcElement, Tooltip, Legend)

interface Props {
  labels: string[]
  data: number[]
  colors?: string[]
}

const props = defineProps<Props>()
const { isDark } = useDarkMode()

const defaultColors = [
  'rgb(16, 185, 129)', // green (groceries)
  'rgb(59, 130, 246)', // blue (transport)
  'rgb(249, 115, 22)', // orange (dining)
  'rgb(168, 85, 247)', // purple (subscriptions)
  'rgb(239, 68, 68)', // red (fitness)
  'rgb(236, 72, 153)', // pink (shopping)
  'rgb(20, 184, 166)', // teal (pharmacy)
  'rgb(99, 102, 241)', // indigo (entertainment)
  'rgb(217, 119, 6)', // amber/brown (books)
  'rgb(107, 114, 128)', // gray (other_services)
  'rgb(148, 163, 184)'  // slate (uncategorized)
]

const getChartColors = () => {
  const style = getComputedStyle(document.documentElement)
  const textColor = style.getPropertyValue('--chart-text').trim()
  return {
    text: textColor
  }
}

const chartData = computed<ChartData<'doughnut'>>(() => ({
  labels: props.labels,
  datasets: [{
    data: props.data,
    backgroundColor: props.colors || defaultColors,
    borderWidth: 0
  }]
}))

const chartOptions = computed<ChartOptions<'doughnut'>>(() => {
  const colors = getChartColors()
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 12
          },
          color: colors.text
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || ''
            const value = new Intl.NumberFormat('nb-NO', {
              style: 'currency',
              currency: 'NOK'
            }).format(context.parsed)
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
            const percentage = ((context.parsed / total) * 100).toFixed(1)
            return `${label}: ${value} (${percentage}%)`
          }
        }
      }
    },
    cutout: '60%'
  }
})
</script>

<template>
  <div class="h-full">
    <Doughnut :key="isDark ? 'dark' : 'light'" :data="chartData" :options="chartOptions" />
  </div>
</template>
