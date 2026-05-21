<template>
  <div class="min-h-screen bg-wasteland-void relative overflow-hidden flex flex-col items-center justify-center">
    
    <button 
      @click="navigateToDashboard" 
      class="absolute top-8 left-8 text-wasteland-dust hover:text-wasteland-ash font-mono text-sm tracking-widest transition-colors cursor-pointer border-b border-transparent hover:border-wasteland-ash pb-1"
    >
      [ ESCAPE_TO_REALITY / 返回大盘 ]
    </button>

    <div class="flex flex-col items-center z-10">
      <div class="text-wasteland-ash text-2xl font-black mb-12 tracking-widest opacity-80">
        PURGATORY / 赛博停尸房
      </div>
      
      <div class="w-64 h-64 border-4 border-wasteland-dust rounded-full flex items-center justify-center mb-16 shadow-[0_0_30px_rgba(117,112,104,0.2)]">
        <span class="text-wasteland-dust font-bold">Woodblock_Standby</span>
      </div>

      <button 
        @click="activateSmasher" 
        class="px-8 py-4 bg-wasteland-blood text-wasteland-ash font-black tracking-widest hover:bg-red-800 transition-colors cursor-pointer shadow-[0_0_15px_rgba(139,26,26,0.5)]"
      >
        [ 物理超度 / SYSTEM_OVERLOAD ]
      </button>
    </div>

    <div class="absolute inset-0 pointer-events-none opacity-10 flex flex-col justify-around overflow-hidden z-0">
      <div class="whitespace-nowrap animate-[marquee_20s_linear_infinite] text-wasteland-dust text-4xl font-black">
        我不想考了... xxx根本背不完... 英语阅读全错... 放弃吧...
      </div>
      <div class="whitespace-nowrap animate-[marquee_15s_linear_infinite_reverse] text-wasteland-dust text-5xl font-black mt-24">
        专业课只看了一遍... 肯定过不了国家线... 好想睡觉...
      </div>
    </div>

    <KeyboardSmasher 
      v-if="isSmasherActive" 
      @close="deactivateSmasher" 
    />

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import KeyboardSmasher from '../components/KeyboardSmasher.vue'

const router = useRouter()

// 记录当前是否激活了物理超度系统
const isSmasherActive=ref(false)


const navigateToDashboard = () => {
  router.push('/dashboard')
}

//激活物理超度系统
const activateSmasher = () => {
  isSmasherActive.value = true
}

//返回功能
const deactivateSmasher = () => {
  //将当前发疯组件的挂载状态重置为false以销毁组件
  isSmasherActive.value = false
  router.push('/dashboard')
}
</script>