import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './assets/styles/main.css'
import './assets/styles/layout.css'
import './assets/styles/gear.css'
import './assets/styles/navigation.css'
import './assets/styles/find-guide.css'
import './assets/styles/partner-market.css'
import './assets/styles/orders.css'
import './assets/styles/dialogs.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
