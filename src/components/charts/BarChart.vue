<script setup lang="ts">
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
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
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    backgroundColor?: string
  }>
  horizontal?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  horizontal: false
})

const { isDark } = useDarkMode()

const getChartColors = () => {
  const style = getComputedStyle(document.documentElement)
  const primary = style.getPropertyValue('--chart-primary').trim()
  const gridColor = style.getPropertyValue('--chart-grid').trim()
  const textColor = style.getPropertyValue('--chart-text').trim()
  return {
    primary: `rgb(${primary})`,
    grid: gridColor,
    text: textColor
  }
}

const chartData = computed<ChartData<'bar'>>(() => {
  const colors = getChartColors()
  return {
    labels: props.labels,
    datasets: props.datasets.map(ds => ({
      label: ds.label,
      data: ds.data,
      backgroundColor: ds.backgroundColor || colors.primary
    }))
  }
})

const chartOptions = computed<ChartOptions<'bar'>>(() => {
  const colors = getChartColors()
  const valueAxis = props.horizontal ? 'x' : 'y'
  const categoryAxis = props.horizontal ? 'y' : 'x'

  return {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: props.horizontal ? 'y' : 'x',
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
            }).format(context.parsed[valueAxis] as number)
            return `${label}: ${value}`
          }
        }
      }
    },
    scales: {
      [categoryAxis]: {
        grid: {
          color: colors.grid
        },
        ticks: {
          color: colors.text
        }
      },
      [valueAxis]: {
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
    <Bar :key="isDark ? 'dark' : 'light'" :data="chartData" :options="chartOptions" />
  </div>
</template>
