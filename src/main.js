import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

const app=createApp(App)
const pinia=createPinia()

app.use(router)
app.use(ElementPlus)
app.use(pinia)

document .documentElement.classList.add('dark')

app.mount('#app')
