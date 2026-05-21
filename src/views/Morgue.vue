<template>
  <div class="min-h-screen bg-wasteland-void text-wasteland-ash p-8 font-mono flex flex-col">
    <header class="w-full border-b border-wasteland-dust pb-4 mb-8 flex justify-between items-center">
      <div>
        <h1 class="text-4xl font-black tracking-tighter">MORGUE / 赛博灵堂</h1>
        <p class="text-wasteland-dust text-xs mt-2">这里堆放着中途倒下或因熬夜断联的研友干尸,请引以为戒</p>
      </div>
      <button 
        @click="navigateToDashboard"
        class="bg-transparent border border-wasteland-dust text-wasteland-dust hover:text-wasteland-ash hover:border-wasteland-ash px-4 py-2 text-sm transition-colors cursor-pointer"
      >
        [ 返回监控大盘 ]
      </button>
    </header>

    <main class="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pr-2">
      <div 
        v-for="corpse in corpses" 
        :key="corpse.id"
        class="border border-wasteland-blood bg-wasteland-surface p-6 relative flex flex-col justify-between"
      >
        <div class="absolute top-0 right-0 bg-wasteland-blood text-wasteland-ash px-2 py-0.5 text-[10px] font-bold tracking-widest">
          DECEASED / 已断联
        </div>

        <div>
          <div class="text-xl font-bold text-wasteland-ash mb-2">
            @{{ corpse.username }}
          </div>
          <div class="text-xs text-wasteland-dust mb-4">
            死亡时间: {{ corpse.deathTime }} | 连累扣除: {{ corpse.penalty }}积分
          </div>
          <div class="bg-wasteland-void border border-gray-800 p-3 text-sm text-wasteland-rust font-sans italic mb-6">
            "{{ corpse.epitaph }}"
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <button 
            @click="spitAtCorpse(corpse.id)"
            class="py-2 bg-transparent border border-wasteland-dust text-wasteland-dust hover:bg-wasteland-dust hover:text-wasteland-void text-xs font-bold transition-colors cursor-pointer"
          >
            [ 啐一口 / 扣积分 ]
          </button>
          <button 
            @click="absorbMerit(corpse.id)"
            class="py-2 bg-transparent border border-wasteland-toxic text-wasteland-toxic hover:bg-wasteland-toxic hover:text-wasteland-void text-xs font-bold transition-colors cursor-pointer"
          >
            [ 吸取功德 / 续命 ]
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useVitalsStore } from '../store/vitals'

const router=useRouter()
const vitalsStore=useVitalsStore()

//模拟“死亡”研友列表数据
const corpses=ref([
  {
    id: 1,
    username: '前端菜狗',
    deathTime: '昨夜 03:00',
    penalty: 50,
    epitaph: '写代码写到崩溃,昨晚两点切去刷视频,道心当场破碎。'
  },
  {
    id: 2,
    username: '背书死士',
    deathTime: '前天 22:15',
    penalty: 30,
    epitaph: 'xxx1000题错太多,直接砸了键盘去睡觉,再也没醒来。'
  },
  {
    id: 3,
    username: '长难句幽魂',
    deathTime: '3天前 12:00',
    penalty: 40,
    epitaph: '英语长难句连看50个,走火入魔,判定赛博脑死亡。'
  }
])

function navigateToDashboard() {
  router.push('/dashboard')
}


function spitAtCorpse(id) {
  alert(`你对该弃考干尸啐了一口,成功加固了你自己的考研防线`)
}

//吸取死者的剩余功德值
function absorbMerit(id) {
  //增加自己的功德值
  vitalsStore.addMerit(5)
  alert(`成功吸收干尸残留功德,你的功德值已增加5点`)
}
</script>