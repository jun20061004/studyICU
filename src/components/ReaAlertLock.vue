<template>
  <div 
    v-if="isLocked" 
    class="fixed inset-0 bg-wasteland-void z-[9999] flex flex-col items-center justify-center p-4 select-none"
  >
    <div class="max-w-2xl w-full text-center border-2 border-wasteland-blood bg-wasteland-surface p-8 shadow-[0_0_50px_rgba(139,26,26,0.6)]">
      <div class="text-wasteland-blood text-3xl font-black tracking-widest mb-4 animate-pulse">
        [ SYSTEM_LOCKDOWN : 赛博锁喉触发 ]
      </div>
      <p class="text-wasteland-ash text-sm mb-8 font-mono">
        检测到当前时间已跨越猝死红线。为了保住你的命与上岸机率，系统已强制锁死。
      </p>
      
      <div class="bg-wasteland-void border border-wasteland-dust p-4 mb-6 text-left font-mono text-wasteland-rust">
        <span class="text-wasteland-dust text-xs block mb-2">[ 请一字不差地输入以下内容以解除锁定 ]</span>
        <span class="text-lg font-bold tracking-wider select-none">{{ targetPledge }}</span>
      </div>

      <div class="relative mb-6">
        <input 
          v-model="userInput"
          type="text"
          placeholder="在此处进行灵魂忏悔..."
          @paste.prevent="handlePaste"
          class="w-full bg-wasteland-void border-2 border-wasteland-dust focus:border-wasteland-blood text-wasteland-ash p-4 font-mono outline-none transition-colors text-center text-base rounded-none"
          autocomplete="off"
        />
      </div>

      <div class="flex justify-between text-xs font-mono text-wasteland-dust">
        <span>输入进度: {{ userInput.length }} / {{ targetPledge.length }}</span>
        <span v-if="hasError" class="text-wasteland-blood animate-bounce">检测到错别字，道心破碎，强制重来！</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const isLocked = ref(false)
const targetPledge = ref('我发誓我现在就合上电脑去睡觉，如果再熬夜我考研必挂，头发掉光。')
const userInput = ref('')
const hasError = ref(false)

//拦截复制粘贴行为
function handlePaste(e) {
  e.preventDefault()
}

watch(userInput, (newVal) => {
  if (!newVal) return
  
  //实时比对输入是否正确
  const currentLength = newVal.length
  const expectedSubstring = targetPledge.value.substring(0, currentLength)
  
  if (newVal !== expectedSubstring) {
    hasError.value = true
    setTimeout(() => {
      userInput.value = ''
      hasError.value = false
    }, 800)
    return
  }
  
  //全字匹配正确则执行注销与强制刷新
  if (newVal === targetPledge.value) {
    localStorage.removeItem('token')
    sessionStorage.clear()
    window.location.reload()
  }
})

//基于PageVisibilityAPI监控切屏逃跑行为
function handleVisibilityChange() {
  if (document.hidden && isLocked.value) {
    userInput.value = ''
  }
}

//检查当前时间是否处于熬夜限制区间
function checkTimeLock() {
  const currentHour = new Date().getHours()
  if (currentHour >= 2 && currentHour < 6) {
    isLocked.value = true
  } else {
    isLocked.value = false
  }
}

let timer = null
onMounted(() => {
  checkTimeLock()
  timer = setInterval(checkTimeLock, 60000)
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>