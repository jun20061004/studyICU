<template>
  <div class="min-h-screen bg-wasteland-void flex items-center justify-center p-4 font-mono select-none">
    <div class="max-w-md w-full border-2 border-wasteland-dust bg-wasteland-surface p-8 relative">
      <div class="absolute top-0 left-0 bg-wasteland-dust text-wasteland-void px-2 py-1 text-xs font-bold">
        SYSTEM_AUTHENTICATION
      </div>
      
      <div class="text-center mb-8 mt-4">
        <h2 class="text-3xl font-black tracking-tighter text-wasteland-ash">STUDY_ICU</h2>
        <p class="text-wasteland-dust text-xs mt-2">欢迎来到地狱,请刷卡凭证坠入底层</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label class="block text-xs font-bold text-wasteland-dust uppercase tracking-widest mb-2">
            [ USERNAME / 幸存者代号 ]
          </label>
          <input 
            v-model="formData.username"
            type="text"
            required
            class="w-full bg-wasteland-void border border-wasteland-dust focus:border-wasteland-toxic text-wasteland-ash p-3 outline-none transition-colors rounded-none"
            autocomplete="off"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-wasteland-dust uppercase tracking-widest mb-2">
            [ PASSWORD / 通行密钥 ]
          </label>
          <input 
            v-model="formData.password"
            type="password"
            required
            class="w-full bg-wasteland-void border border-wasteland-dust focus:border-wasteland-toxic text-wasteland-ash p-3 outline-none transition-colors rounded-none"
          />
        </div>

        <div v-if="!isLoginMode">
          <label class="block text-xs font-bold text-wasteland-dust uppercase tracking-widest mb-2">
            [ CONFIRM_PASSWORD / 确认密钥 ]
          </label>
          <input 
            v-model="formData.confirmPassword"
            type="password"
            required
            class="w-full bg-wasteland-void border border-wasteland-dust focus:border-wasteland-toxic text-wasteland-ash p-3 outline-none transition-colors rounded-none"
          />
        </div>

        <div>
          <button 
            type="submit"
            class="w-full bg-wasteland-rust hover:bg-wasteland-blood text-wasteland-ash py-3 font-bold transition-colors duration-200 cursor-pointer"
          >
            [ {{ isLoginMode ? 'ENGAGE / 建立连接' : 'REGISTER / 申请接入' }} ]
          </button>
        </div>
      </form>

      <div class="mt-6 text-center">
        <button 
          @click="toggleMode"
          class="text-xs text-wasteland-dust hover:text-wasteland-ash transition-colors cursor-pointer border-b border-transparent hover:border-wasteland-ash pb-0.5"
        >
          {{ isLoginMode ? '没有接入凭证? 申请加入生存战' : '已有接入凭证? 返回连接入口' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router=useRouter()
const isLoginMode=ref(true)

const formData=reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

//切换登录和注册模式
function toggleMode() {
  isLoginMode.value=!isLoginMode.value
  formData.username=''
  formData.password=''
  formData.confirmPassword=''
}

//提交表单处理
function handleSubmit() {
  if (!isLoginMode.value && formData.password!==formData.confirmPassword) {
    alert('两次输入的密钥不一致')
    return
  }
  
  //模拟保存Token
  localStorage.setItem('token', 'mock_token_xyz123')
  router.push('/dashboard')
}
</script>