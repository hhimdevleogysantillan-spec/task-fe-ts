import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import '@mdi/font/css/materialdesignicons.css'

import axios from 'axios'
import { vuetify } from './plugins/vuetify'
import { createPinia } from 'pinia'
import './assets/main.css'

axios.defaults.baseURL = import.meta.env.VITE_API_URL
axios.defaults.withCredentials = true
axios.defaults.headers.common['Accept'] = 'application/json'

const pinia = createPinia()

createApp(App).use(vuetify).use(pinia).mount('#app')
