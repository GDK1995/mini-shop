import { createWebHistory, createRouter } from 'vue-router'

import AuthLayout from '../layouts/AuthLayout.vue'
import HomeLayout from '../layouts/HomeLayout.vue'

import Log from '../components/auth/Log.vue'
import SignUp from '../components/auth/SignUp.vue'
import MainPage from '../views/main/MainPage.vue'
import ForgotPsswrd from '../components/auth/ForgotPsswrd.vue'
import ForgotPassword from '../components/auth/forgetPassword/ForgotPassword.vue'
import VerificationCode from '../components/auth/forgetPassword/VerificationCode.vue'
import CreatePassword from '../components/auth/forgetPassword/CreatePassword.vue'

import HomePage from '../views/home/HomePage.vue'
import SaleItemsList from '../components/home/SaleItemsList.vue'
import CurrentItemCard from '../components/cards/CurrentItemCard.vue'

import SearchPage from './../views/search/SearchPage.vue'
import SearchCategories from '../components/search/SearchCategories.vue'

const routes = [
  {
    path: '/',
    name: 'main',
    component: MainPage
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
        {
            path: 'login',
            name: 'login',
            component: Log
        },
        {
            path: 'signup',
            name: 'signup',
            component: SignUp
        },
        {
            path: 'forgot-password',
            component: ForgotPsswrd,
            children: [
                {
                    path: '',
                    name: 'forgot-password',
                    component: ForgotPassword
                },
                {
                    path: 'verification',
                    name: 'verification',
                    component: VerificationCode
                },
                {
                    path: 'create-password',
                    name: 'create-password',
                    component: CreatePassword
                }
            ]
        }
    ]
  },
  {
    path: '',
    component: HomeLayout,
    children: [
        {
            path: 'home',
            name: 'home',
            component: HomePage
        },
        {
          path: 'sale-items/:category/:group',
          name: 'sale items',
          component: SaleItemsList
        },
        {
          path: 'sale-items/:id',
          name: 'sale-item-details',
          component: CurrentItemCard
        },
        {
            path: 'search',
            name: 'search',
            component: SearchPage,
            children: [
              {
                path: 'page',
                name: 'search-page',
                component: SearchCategories
              }
            ]
        },
    ]
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})