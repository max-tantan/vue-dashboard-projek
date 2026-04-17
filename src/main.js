import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './router'

const storedTheme = localStorage.getItem('finance-theme')
if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.setAttribute('data-theme', 'dark')
  document.body.setAttribute('data-theme', 'dark')
}

createApp(App).use(router).mount('#app')
