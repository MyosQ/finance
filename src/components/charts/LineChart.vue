<script setup lang="ts">
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions
} from 'chart.js'
import { useDarkMode } from '@/composables/useDarkMode'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    borderColor?: string
    backgroundColor?: string
  }>
}

const props = defineProps<Props>()
const { isDark } = useDarkMode()

const getChartColors = () => {
  const style = getComputedStyle(document.documentElement)
  const primary = style.getPropertyValue('--chart-primary').trim()
  const gridColor = style.getPropertyValue('--chart-grid').trim()
  const textColor = style.getPropertyValue('--chart-text').trim()
  return {
    primary: `rgb(${primary})`,
    primaryAlpha: `rgba(${primary}, 0.5)`,
    grid: gridColor,
    text: textColor
  }
}

const chartData = computed<ChartData<'line'>>(() => {
  const colors = getChartColors()
  return {
    labels: props.labels,
    datasets: props.datasets.map(ds => ({
      label: ds.label,
      data: ds.data,
      borderColor: ds.borderColor || colors.primary,
      backgroundColor: ds.backgroundColor || colors.primaryAlpha,
      tension: 0.3
    }))
  }
})

const chartOptions = computed<ChartOptions<'line'>>(() => {
  const colors = getChartColors()
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: props.datasets.length > 1,
        position: 'bottom',
        labels: {
          color: colors.text
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || ''
            const value = new Intl.NumberFormat('nb-NO', {
              style: 'currency',
              currency: 'NOK'
            }).format(context.parsed.y)
            return `${label}: ${value}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: colors.grid
        },
        ticks: {
          color: colors.text
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: colors.grid
        },
        ticks: {
          color: colors.text,
          callback: (value) => {
            return new Intl.NumberFormat('nb-NO', {
              style: 'currency',
              currency: 'NOK',
              notation: 'compact'
            }).format(value as number)
          }
        }
      }
    }
  }
})
</script>

<template>
  <div class="h-full">
    <Line :key="isDark ? 'dark' : 'light'" :data="chartData" :options="chartOptions" />
  </div>
</template>
