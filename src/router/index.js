import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import About from '../views/AboutView.vue'
import Task from '../views/TaskView.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/tasks/:id', name: 'TaskDetail', component: Task },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
