import { createRouter, createWebHistory , type RouteRecordRaw} from 'vue-router'
import AdminView from '@/views/AdminView.vue'
import LoginView from '@/views/LoginView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

  export const routes: RouteRecordRaw[] = [
    {path: '/', redirect: '/admin'},
    {path: '/login', name: 'login', component: LoginView},
    {path: '/admin', name: 'admin', component: AdminView},
    {path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView}
  ]

  const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

export default router
