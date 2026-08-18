<script setup>
import { ref } from 'vue'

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
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="home" href="#">Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full justify-center items-center p-container-margin animate-in fade-in zoom-in duration-500 ease-out relative overflow-hidden bg-surface-container-low rounded-xl m-container-margin">
<!-- Decorative Ambient Background Rings -->
<div class="absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl top-0 -left-20 animate-[pulse_6s_ease-in-out_infinite]"></div>
<div class="absolute w-64 h-64 rounded-full bg-secondary-fixed/30 blur-2xl bottom-0 -right-10 animate-[pulse_8s_ease-in-out_infinite_reverse]"></div>
<!-- Success Icon Container -->
<div class="relative z-10 flex items-center justify-center w-24 h-24 mb-stack-lg">
<div class="absolute inset-0 bg-primary/20 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
<div class="relative bg-primary text-on-primary w-20 h-20 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 duration-300">
<span class="material-symbols-outlined text-display-lg" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
</div>
<!-- Main Content -->
<div class="text-center z-10 flex flex-col items-center max-w-md w-full">
<!-- Header -->
<h1 class="font-display-lg text-display-lg text-on-surface mb-stack-sm">Order Confirmed</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">Your meal from Anjali's Kitchen is locked in.</p>
<div class="bg-surface-container/50 px-gutter py-base rounded-full text-on-surface font-label-md tracking-wider mb-section-gap flex items-center gap-base">
<span class="material-symbols-outlined text-[16px] text-primary">receipt_long</span>
            ORDER #5678
        </div>
<!-- Order Summary Card -->
<div class="w-full bg-surface shadow-md rounded-xl p-stack-lg mb-section-gap relative overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg">
<div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-container/20 to-transparent rounded-bl-full pointer-events-none"></div>
<div class="flex items-start justify-between w-full mb-stack-md border-b border-outline-variant/10 pb-stack-md">
<div class="flex flex-col text-left flex-1 min-w-0 pr-stack-md">
<span class="font-title-md text-title-md text-on-surface truncate mb-stack-sm group-hover:text-primary transition-colors">Rajma Chawal</span>
<span class="font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">storefront</span>
                        Anjali's Kitchen
                    </span>
</div>
<div class="flex flex-col items-end shrink-0">
<span class="font-title-md text-title-md text-on-surface">₹195</span>
<span class="font-label-sm text-label-sm text-primary px-2 py-1 bg-primary-container text-on-primary-container rounded-full mt-stack-sm flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">directions_walk</span>
                        Pickup
                    </span>
</div>
</div>
<div class="flex justify-between items-center w-full">
<span class="font-body-md text-body-md text-on-surface-variant">Quantity</span>
<span class="font-label-md text-label-md text-on-surface font-semibold bg-surface-container px-3 py-1 rounded-full">x 2</span>
</div>
</div>
<!-- Action Buttons -->
<div class="flex flex-col w-full gap-stack-md sm:flex-row sm:gap-gutter">
<button class="flex-1 bg-primary text-on-primary font-title-md text-title-md py-stack-md px-gutter rounded-xl shadow-md transition-all duration-200 active:scale-[0.98] hover:bg-surface-tint flex items-center justify-center gap-base">
<span class="material-symbols-outlined">route</span>
                Track Order
            </button>
<button class="flex-1 bg-surface-container text-on-surface font-title-md text-title-md py-stack-md px-gutter rounded-xl shadow-sm transition-all duration-200 active:scale-[0.98] hover:bg-surface-container-high flex items-center justify-center gap-base">
<span class="material-symbols-outlined">home</span>
                Back to Home
            </button>
</div>
</div>
</div></main></div>
  </div>
</template>

<style scoped>
/* Component scoped utility enhancements */
.component-root {
  font-family: 'Inter', sans-serif;
}
h1, h2, h3, .font-display {
  font-family: 'Geist', sans-serif;
}
</style>
