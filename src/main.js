import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Importer routeren

const app = createApp(App);
app.use(router); // Bruk routeren
app.mount('#app');