import { createRouter, createWebHistory } from 'vue-router'
import MarinheirosView from '../views/MarinheirosView.vue'
import BarcosView from '../views/BarcosView.vue'
import ReservasView from '../views/ReservasView.vue'

const routes = [
  {
    path: '/',
    redirect: '/marinheiros'
  },
  {
    path: '/marinheiros',
    name: 'Marinheiros',
    component: MarinheirosView
  },
  {
    path: '/barcos',
    name: 'Barcos',
    component: BarcosView
  },
  {
    path: '/reservas',
    name: 'Reservas',
    component: ReservasView
  }
]

const API_URL = 'http://localhost:3001/marinheiros'

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router