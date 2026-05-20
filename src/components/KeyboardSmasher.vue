<template>
  <div class="fixed inset-0 bg-wasteland-void flex flex-col items-center justify-center z-[999] overflow-hidden select-none">
    
    <button
     @click="closeSmasher"
     class="absolute top-8 right-8 text-wasteland-dust hover:text-wasteland-blood font-mono text-sm tracking-widest transition-colors cursor-pointer border-b border-transparent hover:border-wasteland-blood pb-1 z-50"
     >
    [ ABORT / 终止发疯]
    </button>

    <div class="absolute top-12 w-full px-12 flex flex-col items-center">
      <div class="text-wasteland-dust text-sm font-bold tracking-widest mb-4">
        [ SYSTEM_OVERRIDE : RAGE_MODE_ENGAGED ]
      </div>
      <div class="w-full max-w-2xl h-6 border-2 border-wasteland-dust bg-wasteland-surface relative">
        <div 
          class="h-full transition-all duration-75 ease-out"
          :class="isCritical ? 'bg-wasteland-blood' : 'bg-wasteland-toxic'"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>
      <div class="text-wasteland-ash mt-2 font-mono text-xs">
        当前暴击力: {{ hitCount }} / {{ requiredHits }}
      </div>
    </div>

    <div 
      v-if="!isSmashed" 
      class="text-7xl font-black text-wasteland-ash transition-transform duration-75"
      :style="shakeStyle"
    >
      {{ currentTarget }}
    </div>

    <div v-else class="flex flex-col items-center animate-[pulse_1s_ease-in-out_1]">
      <div class="text-wasteland-blood text-6xl font-black mb-6 tracking-tighter">
        目标已物理超度
      </div>
      <div class="text-wasteland-ash text-xl font-bold mb-12 border-l-4 border-wasteland-toxic pl-4">
        "键盘敲得响,考场哭得惨。发泄完了滚去学习。"
      </div>

      <div class="flex gap-6 z-50">
        <button 
        @click="resetSmasher" 
        class="px-8 py-4 bg-transparent border-2 border-wasteland-rust text-wasteland-rust hover:bg-wasteland-rust hover:text-wasteland-void font-bold transition-colors cursor-pointer"
      >
        [ 重新生成焦虑 ]
      </button>

      <button
      @click="closeSmasher"
      class="px-8 py-4 bg-transparent border-2 border-wasteland-dust text-wasteland-dust hover:bg-wasteland-dust hover:text-wasteland-void font-bold transition-colors cursor-pointer"
      >
        [ 结束发疯 / 返回 ]
      </button>
      </div>
    </div>

    <div v-if="!isSmashed" class="absolute bottom-12 text-wasteland-dust animate-pulse font-bold">
      >> 请疯狂敲击键盘任意键或狂点鼠标 <<
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['close'])

// 焦虑词库配置
const anxietyList = [
  'xxx1000题', 
  '英语长难句', 
  '离散数学', 
  '政治大题', 
  '数据结构', 
  '专业课真题'
]

// 核心状态数据定义
const currentTarget = ref(anxietyList[0])
const hitCount = ref(0)
const requiredHits = ref(50) // 击碎该词条所需的总敲击次数
const isSmashed = ref(false)

// 进度条百分比计算
const progressPercentage = computed(() => {
  console.log('hitCount.value', hitCount.value, 'requiredHits.value', requiredHits.value)
  return Math.min((hitCount.value / requiredHits.value) * 100, 100)
})

/**
 * 临界值判定
 * 作用:当敲击进度超过80%时触发红温状态,在全局UI层面改变进度条颜色以提升压迫感
 */
const isCritical = computed(() => {
  console.log('progressPercentage.value', progressPercentage.value)
  return progressPercentage.value > 80
})

/**
 * 动态震颤样式生成
 * 作用:利用Vue的数据劫持,在每次敲击时实时计算X轴、Y轴的随机偏移量与倾斜角度。
 * 敲击次数越多(hitCount增大),震荡的随机倍率越高,在视觉上呈现出"屏幕即将被敲碎"的失控感。
 */
const shakeStyle = computed(() => {
  console.log('hitCount.value', hitCount.value)
  if (hitCount.value === 0) return {}
  
  const intensity = (hitCount.value / requiredHits.value) * 15
  console.log('intensity', intensity)

  // 偏移
  const randomX = (Math.random() - 0.5) * 2 * intensity
  const randomY = (Math.random() - 0.5) * 2 * intensity
  const randomRotate = (Math.random() - 0.5) * 2 * (intensity / 2)
  
  //临界状态判断
  const color = isCritical.value ? '#8B1A1A' : '#C2BDB5'
  const blur = isCritical.value ? 'blur(1px)' : 'none'

  return {
    transform: `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`,
    color: color,
    filter: blur
  }
})

/**
 * 核心击打处理逻辑
 * 作用:捕获用户的物理输入。一旦达成requiredHits次数,立刻锁定状态,触发组件的粉碎重绘。
 */
const handleHit = () => {
  if (isSmashed.value) return
  
  hitCount.value++
  
  if (hitCount.value >= requiredHits.value) {
    isSmashed.value = true
  }
}

// 重置系统状态
const resetSmasher = () => {
  hitCount.value = 0
  isSmashed.value = false
  // 随机抽取一个不同于当前的焦虑词
  let nextTarget = currentTarget.value
  while(nextTarget === currentTarget.value) {
    nextTarget = anxietyList[Math.floor(Math.random() * anxietyList.length)]
  }
  currentTarget.value = nextTarget
  
  requiredHits.value = Math.floor(Math.random() * 50) + 30
}

const closeSmasher = () => {
  emit('close')
}

// 键盘事件代理
const handleKeydown = (e) => {
  e.preventDefault()
  handleHit()
}

// 生命周期管理:组件挂载时注册全局监听,防止用户需要精准点击某个区域才能生效
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('mousedown', handleHit)
})

// 生命周期管理:组件卸载时必须注销全局事件,防止造成系统级的内存泄漏和事件污染
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('mousedown', handleHit)
})
</script>