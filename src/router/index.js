import { createRouter, createWebHistory } from 'vue-router'

import WelcomeToFoodMap from '../components/Welcome_to_FoodMap.vue'
import FoodRadar from '../components/FoodRadar.vue'
import FoodDetails from '../components/FoodDetails.vue'
import Checkout from '../components/Checkout.vue'
import OrderConfirmation from '../components/OrderConfirmation.vue'
import OrderStatus from '../components/OrderStatus.vue'
import OrderPickup from '../components/OrderPickup.vue'
import OrderCompleted from '../components/OrderCompleted.vue'
import ResidentProfile from '../components/ResidentProfile.vue'

import RoleSelection from '../components/RoleSelection.vue'
import OTPVerification from '../components/OTPVerification.vue'

import VendorDashboard from '../components/VendorDashboard.vue'
import PostNewFood from '../components/PostNewFood.vue'
import YouAreLive from '../components/YouAreLive.vue'
import NewOrder from '../components/NewOrder.vue'
import VendorOrderConfirmed from '../components/VendorOrderConfirmed.vue'
import VendorProfile from '../components/VendorProfile.vue'
import EditVendorProfile from '../components/EditVendorProfile.vue'


const routes = [

  // =========================
  // AUTH / START
  // =========================

  {
    path: '/',
    name: 'Welcome',
    component: WelcomeToFoodMap
  },

  {
    path: '/role-selection',
    name: 'RoleSelection',
    component: RoleSelection
  },

  {
    path: '/otp-verification',
    name: 'OTPVerification',
    component: OTPVerification
  },


  // =========================
  // GUEST
  // =========================

  {
    path: '/guest',
    name: 'Guest',
    component: FoodRadar
  },


  // =========================
  // RESIDENT
  // =========================

  {
    path: '/food-radar',
    name: 'FoodRadar',
    component: FoodRadar
  },

  {
    path: '/food-details',
    name: 'FoodDetails',
    component: FoodDetails
  },

  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout
  },

  {
    path: '/order-confirmation',
    name: 'OrderConfirmation',
    component: OrderConfirmation
  },

  {
    path: '/order-status',
    name: 'OrderStatus',
    component: OrderStatus
  },

  {
    path: '/order-pickup',
    name: 'OrderPickup',
    component: OrderPickup
  },

  {
    path: '/order-completed',
    name: 'OrderCompleted',
    component: OrderCompleted
  },

  {
    path: '/resident-profile',
    name: 'ResidentProfile',
    component: ResidentProfile
  },


  // =========================
  // VENDOR
  // =========================

  {
    path: '/vendor-dashboard',
    name: 'VendorDashboard',
    component: VendorDashboard
  },

  {
    path: '/post-new-food',
    name: 'PostNewFood',
    component: PostNewFood
  },

  {
    path: '/you-are-live',
    name: 'YouAreLive',
    component: YouAreLive
  },

  {
    path: '/new-order',
    name: 'NewOrder',
    component: NewOrder
  },

  {
    path: '/vendor-order-confirmed',
    name: 'VendorOrderConfirmed',
    component: VendorOrderConfirmed
  },

  {
    path: '/vendor-profile',
    name: 'VendorProfile',
    component: VendorProfile
  },

  {
    path: '/edit-vendor-profile',
    name: 'EditVendorProfile',
    component: EditVendorProfile
  },


  // =========================
  // INVALID URL
  // =========================

  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }

]


const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior() {
    return {
      top: 0
    }
  }
})


export default router