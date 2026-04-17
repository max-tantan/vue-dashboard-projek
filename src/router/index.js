import { createRouter, createWebHistory } from 'vue-router'
import DashboardHomeView from '../views/DashboardHomeView.vue'
import TransaksiView from '../views/TransaksiView.vue'
import AnggaranView from '../views/AnggaranView.vue'
import TargetView from '../views/TargetView.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: DashboardHomeView },
  { path: '/transaksi', name: 'Transaksi', component: TransaksiView },
  { path: '/anggaran', name: 'Anggaran', component: AnggaranView },
  { path: '/target', name: 'Target', component: TargetView },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
