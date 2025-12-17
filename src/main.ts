import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import '@mdi/font/css/materialdesignicons.css'

import axios from 'axios'
import { vuetify } from './plugins/vuetify'

axios.defaults.baseURL = import.meta.env.VITE_API_URL
axios.defaults.withCredentials = true
axios.defaults.headers.common['Accept'] = 'application/json'

createApp(App).use(vuetify).mount('#app')
