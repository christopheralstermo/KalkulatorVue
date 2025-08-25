import { createRouter, createWebHistory } from 'vue-router';
import Casio from '../views/Casio.vue'; // Vi lager denne filen i neste trinn

const routes = [
    { path: '/', component: Casio }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;