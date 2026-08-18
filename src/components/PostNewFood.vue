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
function postFood() {
  router.push('/you-are-live')
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"><div class="p-stack-lg flex items-center gap-base"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold"><RouterLink to="/vendor-dashboard" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="home" href="#"><span class="material-symbols-outlined mr-gutter">home</span><span class="font-label-md">Home</span></RouterLink><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold" data-path="explore" href="#"><span class="material-symbols-outlined mr-gutter">explore</span><span class="font-label-md">Explore</span></a><RouterLink to="/new-order" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="orders" href="#"><span class="material-symbols-outlined mr-gutter">receipt_long</span><span class="font-label-md">Orders</span></RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="notifications" href="#"><span class="material-symbols-outlined mr-gutter">notifications</span><span class="font-label-md">Notifications</span></a><RouterLink   to="/edit-vendor-profile" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="profile" href="#"><span class="material-symbols-outlined mr-gutter">person</span><span class="font-label-md">Profile</span></RouterLink></nav><div class="px-base py-stack-lg border-t border-outline-variant/20 space-y-stack-sm"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="settings" href="#"><span class="material-symbols-outlined mr-gutter">settings</span><span class="font-label-md">Help &amp; Settings</span></a><div class="flex items-center gap-gutter px-gutter py-stack-md mt-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider">Resident</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/80 backdrop-blur-xl z-40 flex items-center px-container-margin justify-between"><div class="flex-1 max-w-xl mx-auto"><div class="flex items-center bg-surface-container-high/50 rounded-full px-gutter py-base border border-outline-variant/30 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span></button><div class="h-8 w-[1px] bg-outline-variant/50 mx-base"></div><div class="flex items-center gap-base bg-secondary-container/50 px-gutter py-base rounded-full cursor-pointer hover:bg-secondary-container transition-all"><span class="material-symbols-outlined text-on-secondary-container text-[20px]">supervised_user_circle</span><span class="font-label-md text-on-secondary-container">Resident Mode</span><span class="material-symbols-outlined text-on-secondary-container">expand_more</span></div></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full max-w-2xl mx-auto px-container-margin pb-section-gap">
<div class="relative w-full aspect-video md:aspect-[21/9] bg-surface-container rounded-xl overflow-hidden mb-section-gap cursor-pointer group shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md">
<div class="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-multiply transition-opacity group-hover:opacity-80" data-alt="Close up shot of a steaming bowl of Rajma Chawal (kidney bean curry and rice) on a wooden table, warm, appetizing lighting, high resolution food photography, shallow depth of field, warm tactile colors" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCF6NYjSXc9OspeP1pnTa_kDRcVFJ-6X_jzTTn2Nci-S0z_hZVs5kCYDgif_ukgkwzadu-7R6AutYiubrr4IPxt0FhAXzBXRCwb1euPR188gbVknZXweaixA_2UX5B_uYvk0CxgqJZlSpUtFG5WP5VvBj7uIfUZjPZYmV8o-BXbdqZYya_1ssmnACluTiKD01J13jhxmYCqaM_n8cOKDiC9ga1u0nFKyZjvf7bta75t0orS-GYTzk7U')"></div>
<div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 bg-gradient-to-t from-surface/80 to-transparent">
<div class="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg mb-stack-md transition-transform group-hover:scale-110">
<span class="material-symbols-outlined text-on-primary text-[32px]">add_a_photo</span>
</div>
<span class="font-headline-lg text-title-md text-on-surface">Add a photo</span>
<span class="font-label-md text-on-surface-variant mt-stack-sm">Tap to change image</span>
</div>
</div>
<form class="space-y-section-gap flex-1 flex flex-col">
<div class="space-y-stack-lg">
<div class="flex flex-col">
<label class="font-label-sm text-on-surface mb-stack-sm uppercase tracking-widest opacity-80" for="item-name">What are you selling?</label>
<input class="w-full bg-surface text-on-surface font-display-lg text-headline-lg placeholder-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg p-stack-md transition-all shadow-sm" id="item-name" placeholder="e.g. Home-style Dal Makhani" type="text" value="Rajma Chawal">
</div>
<div class="grid grid-cols-2 gap-gutter">
<div class="flex flex-col">
<label class="font-label-sm text-on-surface mb-stack-sm uppercase tracking-widest opacity-80" for="item-price">Price (₹)</label>
<div class="relative">
<span class="absolute left-stack-md top-1/2 -translate-y-1/2 font-headline-lg text-title-md text-on-surface-variant">₹</span>
<input class="w-full bg-surface text-on-surface font-headline-lg text-title-md pl-12 pr-stack-md py-stack-md focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg transition-all shadow-sm" id="item-price" placeholder="0" type="number" value="80">
</div>
</div>
<div class="flex flex-col">
<label class="font-label-sm text-on-surface mb-stack-sm uppercase tracking-widest opacity-80" for="item-qty">Quantity</label>
<div class="relative">
<input class="w-full bg-surface text-on-surface font-headline-lg text-title-md px-stack-md py-stack-md focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg transition-all shadow-sm" id="item-qty" placeholder="1" type="number" value="12">
<span class="absolute right-stack-md top-1/2 -translate-y-1/2 font-label-md text-on-surface-variant">portions</span>
</div>
</div>
</div>
</div>
<div class="space-y-stack-md relative z-10">
<div class="absolute -inset-section-gap bg-surface-container-low -z-10 rounded-3xl opacity-50 mix-blend-multiply blur-xl"></div>
<label class="font-label-sm text-on-surface mb-stack-sm uppercase tracking-widest opacity-80 block">Ready Time</label>
<div class="grid grid-cols-4 gap-base" id="time-selector">
<button class="time-btn active bg-primary text-on-primary font-label-md py-stack-md rounded-lg shadow-sm transition-transform active:scale-95" type="button">Now</button>
<button class="time-btn bg-surface text-on-surface font-label-md py-stack-md rounded-lg shadow-sm transition-transform active:scale-95 hover:bg-surface-container" type="button">15 min</button>
<button class="time-btn bg-surface text-on-surface font-label-md py-stack-md rounded-lg shadow-sm transition-transform active:scale-95 hover:bg-surface-container" type="button">30 min</button>
<button class="time-btn bg-surface text-on-surface font-label-md py-stack-md rounded-lg shadow-sm transition-transform active:scale-95 hover:bg-surface-container" type="button">Custom</button>
</div>
</div>
<div class="space-y-stack-md">
<div class="flex items-center justify-between">
<label class="font-label-sm text-on-surface uppercase tracking-widest opacity-80">Pickup Location</label>
<button class="flex items-center gap-base text-primary font-label-md hover:opacity-80 transition-opacity" type="button">
<span class="material-symbols-outlined text-[16px]">my_location</span>
            Use current location
         </button>
</div>
<div class="flex items-center bg-surface p-stack-md rounded-lg shadow-sm gap-gutter relative overflow-hidden group cursor-pointer">
<div class="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-on-primary-container">location_on</span>
</div>
<div class="flex flex-col min-w-0 flex-1">
<span class="font-title-md text-on-surface truncate">Bhandup West</span>
<span class="font-label-md text-on-surface-variant truncate">Mumbai, Maharashtra</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 group-hover:text-primary transition-all">chevron_right</span>
</div>
</div>
<div class="mt-auto pt-section-gap">
<button @click="postFood" class="w-full relative overflow-hidden bg-primary text-on-primary font-headline-lg text-title-md py-stack-lg rounded-xl shadow-lg transition-transform active:scale-[0.98] group flex items-center justify-center gap-gutter" type="submit">
<div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none mix-blend-overlay"></div>
<span>Post Now</span>
<span class="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
</button>
</div>
</form>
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
