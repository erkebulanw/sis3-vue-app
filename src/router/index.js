import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../stores/auth'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/recipes', name: 'recipes', component: () => import('../views/RecipesView.vue') },
  {
    path: '/recipes/new',
    name: 'recipe-new',
    component: () => import('../views/RecipeCreateView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/recipes/:id',
    name: 'recipe-details',
    component: () => import('../views/RecipeDetailsView.vue'),
  },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/ProfileView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && isAuthenticated.value) {
    return { name: 'profile' }
  }
})

export default router