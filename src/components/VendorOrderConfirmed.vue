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
function cancelOrder() {
  router.push('/you-are-live')
}
function markPreparing() {
  router.push('/order-completed')
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><RouterLink to="/vendor-dashboard" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="home" href="#">Home</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><RouterLink to="/new-order" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><RouterLink   to="/edit-vendor-profile" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</RouterLink></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full relative">
<div class="px-container-margin py-stack-lg max-w-5xl mx-auto w-full flex-1 flex flex-col gap-section-gap">
<div class="flex flex-col gap-stack-sm text-center md:text-left">
<span class="font-label-sm text-primary uppercase tracking-widest">[ Order Management ]</span>
<h1 class="font-display-lg text-on-surface tracking-tight">Active Orders</h1>
<p class="font-body-md text-on-surface-variant max-w-2xl">Manage your incoming orders and update their status in real-time. Keep your customers informed.</p>
</div>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative">
<div class="lg:col-span-8 flex flex-col gap-stack-lg">
<div class="bg-surface-container rounded-xl p-stack-lg flex flex-col gap-stack-lg relative overflow-hidden group">
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
<div class="flex items-start justify-between relative z-10">
<div class="flex flex-col gap-stack-sm">
<div class="flex items-center gap-stack-md">
<span class="font-title-md text-on-surface">Order #A849-B</span>
<span class="px-stack-md py-stack-sm bg-primary-container text-on-primary-container font-label-sm rounded-full">New</span>
</div>
<span class="font-body-md text-on-surface-variant">Placed at 12:45 PM • by Sarah Jenkins</span>
</div>
<div class="text-right flex flex-col items-end">
<span class="font-title-md text-on-surface">$42.50</span>
<span class="font-label-sm text-primary tracking-wider uppercase">Paid</span>
</div>
</div>
<div class="h-[1px] w-full bg-outline-variant/30"></div>
<div class="flex flex-col gap-stack-md">
<h3 class="font-label-md text-on-surface-variant uppercase tracking-wider">Items</h3>
<div class="flex items-center justify-between p-stack-md bg-surface-container-high rounded-lg group-hover:bg-surface-container-highest transition-colors">
<div class="flex items-center gap-stack-md">
<div class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center font-label-sm text-on-surface">2x</div>
<span class="font-body-md text-on-surface font-medium">Spicy Garlic Noodles</span>
</div>
<span class="font-body-md text-on-surface-variant">$24.00</span>
</div>
<div class="flex items-center justify-between p-stack-md bg-surface-container-high rounded-lg group-hover:bg-surface-container-highest transition-colors">
<div class="flex items-center gap-stack-md">
<div class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center font-label-sm text-on-surface">1x</div>
<span class="font-body-md text-on-surface font-medium">Crispy Tofu Bites</span>
</div>
<span class="font-body-md text-on-surface-variant">$8.50</span>
</div>
<div class="flex items-center justify-between p-stack-md bg-surface-container-high rounded-lg group-hover:bg-surface-container-highest transition-colors">
<div class="flex items-center gap-stack-md">
<div class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center font-label-sm text-on-surface">2x</div>
<span class="font-body-md text-on-surface font-medium">Mango Lassi</span>
</div>
<span class="font-body-md text-on-surface-variant">$10.00</span>
</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<div class="bg-surface-container-low rounded-xl p-stack-lg flex flex-col gap-stack-md">
<div class="flex items-center gap-stack-sm text-primary">
<span class="material-symbols-outlined text-[20px]">notes</span>
<h3 class="font-label-md uppercase tracking-wider">Customer Notes</h3>
</div>
<p class="font-body-md text-on-surface italic bg-surface-container p-stack-md rounded-lg">"Please make the noodles extra spicy! And leave out the cilantro if possible."</p>
</div>
<div class="bg-surface-container-low rounded-xl p-stack-lg flex flex-col gap-stack-md">
<div class="flex items-center gap-stack-sm text-secondary">
<span class="material-symbols-outlined text-[20px]">person</span>
<h3 class="font-label-md uppercase tracking-wider">Customer Info</h3>
</div>
<div class="flex flex-col gap-stack-sm bg-surface-container p-stack-md rounded-lg">
<span class="font-body-md text-on-surface font-medium">Sarah Jenkins</span>
<span class="font-body-md text-on-surface-variant text-sm">+1 (555) 019-8372</span>
</div>
</div>
</div>
</div>
<div class="lg:col-span-4 flex flex-col gap-stack-lg relative lg:sticky lg:top-24 self-start">
<div class="bg-surface-container rounded-xl p-stack-lg flex flex-col gap-stack-lg shadow-sm relative overflow-hidden">
<div class="absolute inset-0 pointer-events-none opacity-[0.03]" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23151c27\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
<h2 class="font-title-md text-on-surface">Order Progress</h2>
<div class="flex flex-col relative z-10 pl-stack-md">
<div class="absolute left-[27px] top-[24px] bottom-[24px] w-[2px] bg-outline-variant/30"></div>
<div class="absolute left-[27px] top-[24px] h-[0%] w-[2px] bg-primary transition-all duration-500 ease-out" id="progress-line"></div>
<div class="flex items-start gap-stack-md relative mb-stack-lg group cursor-pointer" onclick="updateStatus(0)">
<div class="w-6 h-6 rounded-full bg-primary flex items-center justify-center relative z-10 ring-4 ring-surface-container shadow-sm transition-transform group-hover:scale-110">
<span class="material-symbols-outlined text-[14px] text-on-primary">check</span>
</div>
<div class="flex flex-col pt-0.5">
<span class="font-label-md text-on-surface">Confirmed</span>
<span class="font-body-md text-on-surface-variant text-sm">Order accepted</span>
</div>
</div>
<div class="flex items-start gap-stack-md relative mb-stack-lg group cursor-pointer" onclick="updateStatus(1)">
<div class="w-6 h-6 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center relative z-10 ring-4 ring-surface-container transition-transform group-hover:scale-110" id="step-1-icon">
</div>
<div class="flex flex-col pt-0.5">
<span class="font-label-md text-on-surface-variant" id="step-1-text">Preparing</span>
<span class="font-body-md text-on-surface-variant text-sm opacity-60">Kitchen is working</span>
</div>
</div>
<div class="flex items-start gap-stack-md relative mb-stack-lg group cursor-pointer" onclick="updateStatus(2)">
<div class="w-6 h-6 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center relative z-10 ring-4 ring-surface-container transition-transform group-hover:scale-110" id="step-2-icon">
</div>
<div class="flex flex-col pt-0.5">
<span class="font-label-md text-on-surface-variant" id="step-2-text">Ready</span>
<span class="font-body-md text-on-surface-variant text-sm opacity-60">Waiting for pickup</span>
</div>
</div>
<div class="flex items-start gap-stack-md relative group cursor-pointer" onclick="updateStatus(3)">
<div class="w-6 h-6 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center relative z-10 ring-4 ring-surface-container transition-transform group-hover:scale-110" id="step-3-icon">
</div>
<div class="flex flex-col pt-0.5">
<span class="font-label-md text-on-surface-variant" id="step-3-text">Completed</span>
<span class="font-body-md text-on-surface-variant text-sm opacity-60">Order picked up</span>
</div>
</div>
</div>
<button  @click="markPreparing" class="mt-stack-md w-full bg-primary hover:bg-primary/90 text-on-primary font-label-md py-stack-md rounded-lg shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-stack-sm relative overflow-hidden group" id="main-action-btn" onclick="advanceStatus()">
<div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
<span class="material-symbols-outlined text-[20px] relative z-10">skillet</span>
<span class="relative z-10" id="main-action-text">Mark Preparing</span>
</button>
<button @click="cancelOrder" class="w-full bg-transparent border border-outline text-on-surface font-label-md py-stack-md rounded-lg hover:bg-surface-container-high transition-colors">Cancel Order</button>
</div>
<div class="bg-surface-container-lowest p-stack-md rounded-xl shadow-sm flex items-center gap-stack-md">
<div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant">timer</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-on-surface-variant uppercase tracking-wider">Est. Prep Time</span>
<span class="font-title-md text-on-surface">15 mins</span>
</div>
</div>
</div>
</div>
</div>
</div>
</main></div>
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
