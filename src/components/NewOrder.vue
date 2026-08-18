<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const emit = defineEmits(['navigate', 'action'])

// Component State & Methods
const activeTab = ref('all')
const selectedDistance = ref('500m')

function handleAction(actionName, payload) {
  emit('action', { action: actionName, payload })
}

function navigateTo(route) {
  emit('navigate', route)
}
function acceptOrder() {
  router.push('/vendor-order-confirmed')
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div>
        <nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident">
            <RouterLink to="/vendor-dashboard" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="home" href="#">Home</RouterLink>
            <a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a>
            <RouterLink to="/new-order"class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</RouterLink>
            <a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a>
            <RouterLink   to="/edit-vendor-profile" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</RouterLink>
        </div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a>
            <a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="vendor-orders" href="#">Vendor Orders</a>
            <a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20">
                <div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72">
                    <header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter">
                        <div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"> <RouterLink
  to="/edit-vendor-profile"
  class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary"
  id="toggle-resident"
>
  Profile
</RouterLink>

<RouterLink
  to="/edit-vendor-profile"
  class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant"
  id="toggle-vendor"
>
  Vendor
</RouterLink>R</div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header>
                        <main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full relative overflow-hidden bg-background">
<!-- Decorative background elements -->
<div class="absolute inset-0 pointer-events-none opacity-50 z-0">
<div class="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-primary/5 rounded-full blur-[80px]"></div>
<div class="absolute bottom-[20%] left-[5%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-tertiary/5 rounded-full blur-[60px]"></div>
</div>
<!-- Main Content Container -->
<div class="w-full max-w-3xl mx-auto px-container-margin py-stack-lg flex-1 flex flex-col justify-center relative z-10 min-h-[calc(100vh-80px)]">
<!-- Header -->
<div class="mb-section-gap flex flex-col items-center text-center">
<div class="inline-flex items-center gap-base px-gutter py-stack-sm rounded-full bg-error-container text-on-error-container font-label-md shadow-sm mb-stack-md animate-pulse">
<span class="material-symbols-outlined text-[18px]">notifications_active</span>
                New Incoming Order
            </div>
<h1 class="font-display-lg text-display-lg text-on-surface mb-stack-sm tracking-tight">Action Required</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">Please review and confirm the details below to begin preparation.</p>
</div>
<!-- Order Card Container -->
<div class="bg-surface-container rounded-2xl shadow-xl p-stack-lg relative overflow-hidden group transition-transform duration-300 hover:scale-[1.01]">
<!-- Subtle accent graphic -->
<div class="absolute -top-16 -right-16 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
<div class="flex flex-col md:flex-row gap-gutter md:gap-section-gap mb-stack-lg">
<!-- Left: Order Details -->
<div class="flex-1 space-y-stack-md">
<div class="flex justify-between items-start">
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-sm">Order #8842</p>
<h2 class="font-headline-lg text-headline-lg text-on-surface">Rajma Chawal</h2>
</div>
<div class="flex items-center gap-stack-sm bg-surface rounded-lg px-stack-md py-stack-sm shadow-sm">
<span class="font-label-md text-label-md text-on-surface-variant">Qty</span>
<span class="font-title-md text-title-md text-on-surface">2</span>
</div>
</div>
<!-- Micro-info grid -->
<div class="grid grid-cols-2 gap-stack-md pt-stack-md border-t border-outline-variant/30">
<div class="flex items-center gap-stack-sm">
<div class="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary text-[20px]">shopping_bag</span>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Type</p>
<p class="font-body-md text-body-md text-on-surface font-medium">Pickup</p>
</div>
</div>
<div class="flex items-center gap-stack-sm">
<div class="w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-tertiary text-[20px]">schedule</span>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Time</p>
<p class="font-body-md text-body-md text-on-surface font-medium text-error">5 min ago</p>
</div>
</div>
</div>
</div>
<!-- Right: Customer & Price -->
<div class="flex-shrink-0 w-full md:w-48 bg-surface rounded-xl p-stack-md flex flex-col justify-between shadow-sm">
<div class="mb-stack-md">
<p class="font-label-sm text-label-sm text-on-surface-variant uppercase mb-stack-sm">Customer</p>
<div class="flex items-center gap-stack-sm">
<div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary font-label-sm">
                                AR
                            </div>
<span class="font-body-md text-body-md text-on-surface font-medium">Aryan R.</span>
</div>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant uppercase mb-stack-sm">Total</p>
<p class="font-display-lg text-headline-lg text-primary tracking-tight">₹160</p>
</div>
</div>
</div>
<!-- Actions -->
<div class="flex flex-col sm:flex-row gap-gutter mt-stack-lg border-t border-outline-variant/30 pt-stack-lg">
<button class="flex-1 py-stack-md px-gutter bg-surface hover:bg-surface-variant text-error font-title-md text-title-md rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-stack-sm">
<span class="material-symbols-outlined">close</span>
                    Decline
                </button>
<button @click="acceptOrder" class="flex-[2] py-stack-md px-gutter bg-primary hover:bg-surface-tint text-on-primary font-title-md text-title-md rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-stack-sm relative overflow-hidden group" id="accept-order-btn">
<!-- Button highlight effect -->
<div class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
<span class="material-symbols-outlined">check</span>
<span>Accept Order</span>
</button>
</div>
<!-- Hidden Confirmation State Overlay (Revealed via JS) -->
<div class="absolute inset-0 bg-surface-container flex flex-col items-center justify-center opacity-0 pointer-events-none transition-opacity duration-500 z-20" id="confirmation-overlay">
<div class="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mb-stack-md scale-50 transition-transform duration-500" id="success-icon">
<span class="material-symbols-outlined text-[40px] text-on-primary-container">check_circle</span>
</div>
<h3 class="font-headline-lg text-headline-lg text-on-surface mb-stack-sm translate-y-4 opacity-0 transition-all duration-500 delay-100" id="success-text-1">Order Confirmed!</h3>
<p class="font-body-md text-body-md text-on-surface-variant translate-y-4 opacity-0 transition-all duration-500 delay-200" id="success-text-2">Moving to preparation list...</p>
<!-- Loading indicator -->
<div class="mt-stack-lg w-48 h-1 bg-surface-variant rounded-full overflow-hidden translate-y-4 opacity-0 transition-all duration-500 delay-300" id="success-loader">
<div class="h-full bg-primary rounded-full w-0 animate-[progress_2s_ease-in-out_forwards]"></div>
</div>
</div>
</div>
<!-- Live Map Context Area -->
<div class="mt-section-gap grid grid-cols-1 md:grid-cols-2 gap-gutter">
<div class="bg-surface-container-low rounded-xl p-stack-md flex items-center gap-stack-md">
<div class="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center relative">
<div class="absolute inset-0 bg-primary rounded-full animate-ping opacity-20"></div>
<span class="material-symbols-outlined text-primary text-[24px]">radar</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-surface-variant">Live Radar</p>
<p class="font-body-md text-body-md text-on-surface">3 other customers looking nearby</p>
</div>
</div>
<div class="bg-surface-container-low rounded-xl p-stack-md flex items-center justify-between">
<div>
<p class="font-label-md text-label-md text-on-surface-variant mb-stack-sm">Daily Goal</p>
<div class="flex items-end gap-stack-sm">
<span class="font-title-md text-title-md text-on-surface">14</span>
<span class="font-body-md text-body-md text-on-surface-variant pb-1">/ 20 Orders</span>
</div>
</div>
<!-- Simple inline SVG chart -->
<div class="w-16 h-16 relative">
<svg class="w-full h-full text-surface-variant" viewBox="0 0 36 36">
<path class="text-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="100, 100" stroke-width="3"></path>
<path class="text-primary transition-all duration-1000 ease-out" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" id="progress-circle" stroke="currentColor" stroke-dasharray="70, 100" stroke-width="3"></path>
</svg>
</div>
</div>
</div>
</div>
</div>

</main></div>
  </div>
</template>

<style >
@keyframes shimmer {
        100% {
            transform: translateX(100%);
        }
    }
    @keyframes progress {
        0% { width: 0%; }
        100% { width: 100%; }
    }

@keyframes shimmer {
        100% {
            transform: translateX(100%);
        }
    }
    @keyframes progress {
        0% { width: 0%; }
        100% { width: 100%; }
    }
</style>
