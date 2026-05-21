import {defineStore} from'pinia'
import {ref} from'vue'

export const useVitalsStore=defineStore('vitals',()=>{
  const surviveDays=ref(42)
  const keyboardHits=ref(12450)        // 今日键盘敲击次数
  const meritPoints=ref(998)           // 当前功德值
  const maxEmoIndex=ref(89)             // 历史最高EMO指数
})

function increaseHits() {
  keyboardHits.value++
}

function addMerit(val=1) {
  meritPoints.value+=val
}

return {
  surviveDays,
  keyboardHits,
  meritPoints,
  maxEmoIndex,
  increaseHits,
  addMerit
}