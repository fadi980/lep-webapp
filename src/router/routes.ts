import type { RouteRecordRaw } from 'vue-router';
import LoginPage from 'src/pages/Login.vue';
import { useAuthStore } from '../stores/auth';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => {
      console.log('Router path /, loading MainLayout.vue');
      return import('layouts/MainLayout.vue')
    },
    beforeEnter: (to, from, next) => {
      console.log('Before entering: /', 'to:', to, 'from:', from);
      next();
    },
    children: [
      {
        path: '',
        component: async () => import('pages/mainPage1.vue')
      }
    ],
  },
  {
    path: '/store',
    component: () => {
      console.log('store path, loading MainLayout.vue');
      return import('layouts/MainLayout.vue')
    },
    beforeEnter: (to, from, next) => {
      console.log('Before entering: /', 'to:', to, 'from:', from);
      next();
    },
    children: [
      {
        path: '/store/:url_name',
        component: () => import('pages/store/StorePage.vue'),
      }]
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: {
      // This ensures the page doesn't use any layout
      layout: false,
      // Optional: Add this if you want to prevent authenticated users from accessing
      requiresAuth: false,
    }
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
