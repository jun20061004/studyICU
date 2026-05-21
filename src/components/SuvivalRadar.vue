<template>
  <div ref="radarChartRef" class="w-full h-[400px]"></div>
</template>

<script setup>
import { ref, onMounted, markRaw, watch } from 'vue'
import * as echarts from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([RadarChart, CanvasRenderer])

const props = defineProps({
  stats: {
    type: Array,
    default: () => [80, 50, 90, 40, 70, 85]
  }
})

const radarChartRef = ref(null)
let chart = null

onMounted(() => {
  if (radarChartRef.value) {
    chart = markRaw(echarts.init(radarChartRef.value))
    const option = {
      radar: {
        indicator: [
          { name: '抗压度', max: 100 },
          { name: '功德值', max: 100 },
          { name: '存活时长', max: 100 },
          { name: '连坐指数', max: 100 },
          { name: '发疯频次', max: 100 },
          { name: '专注度', max: 100 }
        ],
        splitArea: { show: false },
        splitLine: {
          lineStyle: { color: '#757068', opacity: 0.5 }
        },
        axisLine: {
          lineStyle: { color: '#757068', opacity: 0.5 }
        },
        axisName: {
          color: '#C2BDB5',
          fontFamily: 'monospace',
          fontWeight: 'bold'
        }
      },
      series: [
        {
          name: 'Survival Stats',
          type: 'radar',
          data: [
            {
              value: props.stats,
              name: 'Current User',
              lineStyle: {
                color: '#B4D633',
                width: 2
              },
              areaStyle: {
                color: '#B4D633',
                opacity: 0.2
              },
              itemStyle: {
                color: '#B4D633'
              }
            }
          ]
        }
      ]
    }
    
    chart.setOption(option)
    
    window.addEventListener('resize', () => {
      chart?.resize()
    })
  }
})

//监听数据变化动态更新图表组件
watch(() => props.stats, (newStats) => {
  chart?.setOption({
    series: [{
      data: [{ value: newStats ,name:'Current User'}]
    }]
  })
}, { deep: true })
</script>