// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Auth pages
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

// Layout
import MainLayout from '../layout/MainLayout.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView
  },

  // Main layout with sidebar + navbar
  {
    path: '/mainLayout',
    component: MainLayout,
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../views/DashboardView.vue')
      },
      {
        path: '/notes',
        name: 'Notes',
        component: () => import('../views/NoteView.vue')
      },
      {
        path: '/profile',
        name: 'Profile',
        component: () => import('../views/ProfileView.vue')
      },
      {
        path: '/settings',
        name: 'Settings',
        component: () => import('../views/SettingsView.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
