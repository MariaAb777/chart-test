import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'progress',
    component: () => import('../views/ProgressDemo.vue'),
    meta: { title: 'Круговой прогресс' }
  },
  {
    path: '/chart',
    name: 'chart',
    component: () => import('../views/ChartPage.vue'),
    meta: { title: 'Круговая диаграмма' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = to.meta?.title ? `${to.meta.title} | Test Task` : 'Test Task'
  next()
})

export default router
