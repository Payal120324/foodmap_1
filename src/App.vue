<script setup>
import { ref, computed } from 'vue'

// Import all FoodMap cards/screens
import Welcome_to_FoodMap from './components/Welcome_to_FoodMap.vue'
import FoodRadar from './components/FoodRadar.vue'
import FoodDetails from './components/FoodDetails.vue'
import Checkout from './components/Checkout.vue'
import OrderConfirmation from './components/OrderConfirmation.vue'
import OrderStatus from './components/OrderStatus.vue'
import OrderPickup from './components/OrderPickup.vue'
import OrderCompleted from './components/OrderCompleted.vue'
import ResidentProfile from './components/ResidentProfile.vue'
import VendorDashboard from './components/VendorDashboard.vue'
import PostNewFood from './components/PostNewFood.vue'
import YouAreLive from './components/YouAreLive.vue'
import NewOrder from './components/NewOrder.vue'
import VendorOrderConfirmed from './components/VendorOrderConfirmed.vue'
import VendorProfile from './components/VendorProfile.vue'
import EditVendorProfile from './components/EditVendorProfile.vue'
import RoleSelection from './components/RoleSelection.vue'
import OTPVerification from './components/OTPVerification.vue'

const screens = [
  { id: 'welcome', title: 'Welcome to FoodMap', category: 'Auth & Onboarding', component: Welcome_to_FoodMap },
  { id: 'food_radar', title: 'Food Radar (Home)', category: 'Resident Flow', component: FoodRadar },
  { id: 'food_details', title: 'Food Details (Rajma Chawal)', category: 'Resident Flow', component: FoodDetails },
  { id: 'checkout', title: 'Checkout & Payment', category: 'Resident Flow', component: Checkout },
  { id: 'order_confirmation', title: 'Order Confirmation', category: 'Resident Flow', component: OrderConfirmation },
  { id: 'order_status', title: 'Live Order Status', category: 'Resident Flow', component: OrderStatus },
  { id: 'order_pickup', title: 'Pick Up Your Order', category: 'Resident Flow', component: OrderPickup },
  { id: 'order_completed', title: 'Order Completed & Review', category: 'Resident Flow', component: OrderCompleted },
  { id: 'resident_profile', title: 'Resident Profile', category: 'Resident Flow', component: ResidentProfile },
  
  { id: 'vendor_dashboard', title: 'Vendor Dashboard', category: 'Vendor Flow', component: VendorDashboard },
  { id: 'post_new_food', title: 'Post New Food', category: 'Vendor Flow', component: PostNewFood },
  { id: 'you_are_live', title: "You're Live Celebration", category: 'Vendor Flow', component: YouAreLive },
  { id: 'new_order', title: 'New Order Notification', category: 'Vendor Flow', component: NewOrder },
  { id: 'vendor_order_confirmed', title: 'Vendor Order Confirmed', category: 'Vendor Flow', component: VendorOrderConfirmed },
  { id: 'vendor_profile', title: 'Vendor Profile (Public)', category: 'Vendor Flow', component: VendorProfile },
  { id: 'edit_vendor_profile', title: 'Edit Vendor Profile', category: 'Vendor Flow', component: EditVendorProfile },

  { id: 'role_selection', title: 'Role Selection Standalone', category: 'Auth Standalone', component: RoleSelection },
  { id: 'otp_verification', title: 'OTP Verification Standalone', category: 'Auth Standalone', component: OTPVerification }
]

const currentScreenId = ref('welcome')
const isDrawerOpen = ref(false)

const currentScreen = computed(() => {
  return screens.find((s) => s.id === currentScreenId.value) || screens[0]
})

function setScreen(id) {
  currentScreenId.value = id
  isDrawerOpen.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="app-root relative min-h-screen bg-background text-on-surface">
    <!-- Floating Navigator Pill -->
    <div class="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      <!-- Quick Navigation Button -->
      <button
        type="button"
        class="flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-bold shadow-2xl hover:bg-surface-tint active:scale-95 transition-all border border-white/20 backdrop-blur-lg cursor-pointer"
        @click="isDrawerOpen = !isDrawerOpen"
      >
        <span class="material-symbols-outlined text-[20px]">dashboard_customize</span>
        <span class="text-xs uppercase tracking-wider font-bold">All Cards ({{ screens.length }})</span>
        <span class="material-symbols-outlined text-[18px] transition-transform" :class="{ 'rotate-180': isDrawerOpen }">
          expand_less
        </span>
      </button>
    </div>

    <!-- Slide-over Drawer / Card Selector Modal -->
    <Transition name="fade">
      <div
        v-if="isDrawerOpen"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end"
        @click="isDrawerOpen = false"
      >
        <div
          class="w-full max-w-md h-full bg-surface shadow-2xl p-6 overflow-y-auto flex flex-col justify-between"
          @click.stop
        >
          <div>
            <div class="flex items-center justify-between pb-4 border-b border-outline-variant/30">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
                  <span class="material-symbols-outlined text-[18px]">restaurant_menu</span>
                </div>
                <div>
                  <h3 class="font-headline-lg text-lg font-bold text-on-surface leading-none">FoodMap Cards</h3>
                  <span class="text-[11px] text-on-surface-variant">Project Final (18 Components)</span>
                </div>
              </div>
              <button
                class="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant"
                @click="isDrawerOpen = false"
              >
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <!-- List of Cards grouped by Category -->
            <div class="mt-4 space-y-4">
              <div
                v-for="category in ['Auth & Onboarding', 'Resident Flow', 'Vendor Flow', 'Auth Standalone']"
                :key="category"
                class="space-y-1.5"
              >
                <h4 class="text-[11px] font-bold uppercase tracking-wider text-primary px-2 pt-2">
                  {{ category }}
                </h4>
                <div class="grid grid-cols-1 gap-1">
                  <button
                    v-for="s in screens.filter((sc) => sc.category === category)"
                    :key="s.id"
                    type="button"
                    class="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-left text-sm transition-all"
                    :class="
                      currentScreenId === s.id
                        ? 'bg-primary text-on-primary font-semibold shadow-sm'
                        : 'hover:bg-surface-container text-on-surface'
                    "
                    @click="setScreen(s.id)"
                  >
                    <span class="truncate">{{ s.title }}</span>
                    <span
                      class="material-symbols-outlined text-[16px]"
                      :class="currentScreenId === s.id ? 'opacity-100' : 'opacity-0'"
                    >
                      check
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-6 border-t border-outline-variant/30 text-center">
            <p class="text-xs text-on-surface-variant">
              Viewing: <strong>{{ currentScreen.title }}</strong>
            </p>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Main View Component Render -->
    <main class="w-full">
      <component :is="currentScreen.component" />
    </main>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
