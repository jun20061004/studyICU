<template>
  <div class="min-h-screen bg-wasteland-void text-wasteland-ash p-8 font-mono flex flex-col">
    <!-- 顶部：滚动阵亡名单 -->
    <header class="w-full border-b border-wasteland-dust pb-4 mb-8">
      <div class="flex items-center text-wasteland-blood text-sm animate-pulse">
        <span class="font-bold mr-4">[SYSTEM WARNING]</span>
        <!-- 暂时模拟 -->
        <marquee scrollamount="5">昨夜 03:00，用户 @前端菜狗 停止了打卡，已被移入赛博停尸房，其连坐小队扣除 50 祈福金...</marquee>
      </div>
      <h1 class="text-4xl font-black mt-4 tracking-tighter">StudyICU / 赛博监控大盘</h1>
    </header>

    <!-- 主体内容区：左右分栏 -->
    <main class="flex-1 flex flex-col lg:flex-row gap-8">
      <!-- 左侧：生命体征面板 -->
      <section class="flex-1 border border-wasteland-dust p-6 bg-wasteland-surface relative">
        <div class="absolute top-0 left-0 bg-wasteland-dust text-wasteland-void px-2 py-1 text-xs font-bold">
          VITALS_MONITOR
        </div>
        <!-- 生命体征数据 (模拟) -->
        <ul class="mt-6 space-y-6">
          <li class="flex justify-between items-end border-b border-gray-700 pb-2">
            <span class="text-wasteland-dust">连续存活天数</span>
            <span class="text-4xl font-bold text-wasteland-toxic">42 <span class="text-sm">DAYS</span></span>
          </li>
          <li class="flex justify-between items-end border-b border-gray-700 pb-2">
            <span class="text-wasteland-dust">今日键盘敲击数</span>
            <span class="text-4xl font-bold">12,450 <span class="text-sm">HITS</span></span>
          </li>
          <li class="flex justify-between items-end border-b border-gray-700 pb-2">
            <span class="text-wasteland-dust">当前功德值</span>
            <span class="text-4xl font-bold text-wasteland-rust">998 <span class="text-sm">PTS</span></span>
          </li>
          <li class="flex justify-between items-end border-b border-gray-700 pb-2">
            <span class="text-wasteland-dust">历史最高 EMO 指数</span>
            <span class="text-4xl font-bold text-wasteland-blood">89% <span class="text-sm">CRITICAL</span></span>
          </li>
        </ul>

        <div class="mt-12">
          <button 
          @click="navigateToPurgatory"
          class="w-full bg-wasteland-rust hover:bg-wasteland-blood text-wasteland-ash py-4 font-bold transition-colors duration-200">
            [ 进入发疯宣泄室 ]
          </button>
        </div>
      </section>

      <!-- 右侧：雷达图容器 -->
      <section class="flex-1 border border-wasteland-dust p-6 bg-wasteland-surface relative flex items-center justify-center">
        <div class="absolute top-0 right-0 bg-wasteland-dust text-wasteland-void px-2 py-1 text-xs font-bold">
          RADAR_SCAN
        </div>
        <div ref="radarChartRef" class="w-full h-[400px]"></div>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, markRaw } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([RadarChart, CanvasRenderer])

const router = useRouter()

const navigateToPurgatory = () => {
  router.push('/purgatory')
}

const radarChartRef = ref(null)

onMounted(() => {
  if (radarChartRef.value) {
    // 使用 markRaw 阻止 Vue 对 Echarts 实例进行 Proxy 响应式劫持，提升性能
    const chart = markRaw(echarts.init(radarChartRef.value))
    
    // 废土风雷达图配置项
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
        // 雷达图背景网格线设置
        splitArea: { show: false },
        splitLine: {
          lineStyle: { color: '#757068', opacity: 0.5 } // wasteland-dust
        },
        axisLine: {
          lineStyle: { color: '#757068', opacity: 0.5 }
        },
        axisName: {
          color: '#C2BDB5', // wasteland-ash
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
              value: [80, 50, 90, 40, 70, 85],
              name: 'Current User',
              // 数据多边形的样式设置
              lineStyle: {
                color: '#B4D633', // wasteland-toxic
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

    // 监听窗口大小变化，使图表自适应
    window.addEventListener('resize', () => {
      chart.resize()
    })
  }
})
</script>