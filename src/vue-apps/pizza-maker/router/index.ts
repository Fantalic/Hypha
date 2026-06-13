import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import Home from "@pizza/views/Home.vue"
import Order from "@pizza/views/Order.vue"
import MakePizza from "@pizza/views/MakePizza.vue"

export const routes = [
  { path: '/', component: Home },
  { path: '/order', component: Order },
  { path: '/make-pizza', component: MakePizza }
]

const history = import.meta.env.PUBLIC_ASTRO
  ? createWebHashHistory()
  : createWebHistory()

const router = createRouter({ history, routes })

export default router
