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
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"><div class="p-stack-lg flex items-center gap-base"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="home" href="#"><span class="material-symbols-outlined mr-gutter">home</span><span class="font-label-md">Home</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="explore" href="#"><span class="material-symbols-outlined mr-gutter">explore</span><span class="font-label-md">Explore</span></a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold" data-path="orders" href="#"><span class="material-symbols-outlined mr-gutter">receipt_long</span><span class="font-label-md">Orders</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="notifications" href="#"><span class="material-symbols-outlined mr-gutter">notifications</span><span class="font-label-md">Notifications</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="profile" href="#"><span class="material-symbols-outlined mr-gutter">person</span><span class="font-label-md">Profile</span></a></nav><div class="px-base py-stack-lg border-t border-outline-variant/20 space-y-stack-sm"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="settings" href="#"><span class="material-symbols-outlined mr-gutter">settings</span><span class="font-label-md">Help &amp; Settings</span></a><div class="flex items-center gap-gutter px-gutter py-stack-md mt-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider">Resident</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/80 backdrop-blur-xl z-40 flex items-center px-container-margin justify-between"><div class="flex-1 max-w-xl mx-auto"><div class="flex items-center bg-surface-container-high/50 rounded-full px-gutter py-base border border-outline-variant/30 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span></button><div class="h-8 w-[1px] bg-outline-variant/50 mx-base"></div><div class="flex items-center gap-base bg-secondary-container/50 px-gutter py-base rounded-full cursor-pointer hover:bg-secondary-container transition-all"><span class="material-symbols-outlined text-on-secondary-container text-[20px]">supervised_user_circle</span><span class="font-label-md text-on-secondary-container">Resident Mode</span><span class="material-symbols-outlined text-on-secondary-container">expand_more</span></div></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full relative">
<div class="px-container-margin pb-stack-lg pt-section-gap flex flex-col gap-stack-lg max-w-[800px] mx-auto w-full">
<div class="flex items-center justify-between">
<div class="flex flex-col gap-stack-sm">
<span class="font-headline-lg text-headline-lg text-on-surface">Track Order</span>
<span class="font-body-lg text-body-lg text-on-surface-variant flex items-center gap-base">
                    Order #1234
                    <span class="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                    Today, 12:45 PM
                </span>
</div>
<div class="px-stack-md py-base bg-surface-container-high rounded-full flex items-center gap-base">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="font-label-md text-label-md text-on-surface">Preparing</span>
</div>
</div>
<div class="bg-surface-container rounded-3xl p-stack-lg relative overflow-hidden flex flex-col gap-stack-lg shadow-sm">
<div class="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
<div class="flex flex-col gap-section-gap relative z-10">
<div class="flex flex-col">
<div class="flex items-start gap-stack-lg relative">
<div class="absolute left-4 top-4 bottom-4 w-0.5 bg-outline-variant/30 z-0"></div>
<div class="flex flex-col gap-section-gap z-10 w-full">
<div class="flex gap-stack-lg w-full items-start group">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-md">
<span class="material-symbols-outlined text-on-primary text-[16px]">check</span>
</div>
<div class="flex flex-col gap-stack-sm pt-1">
<span class="font-title-md text-title-md text-on-surface leading-none">Order Placed</span>
<span class="font-body-md text-body-md text-on-surface-variant">12:45 PM</span>
</div>
</div>
<div class="flex gap-stack-lg w-full items-start group">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-md">
<span class="material-symbols-outlined text-on-primary text-[16px]">check</span>
</div>
<div class="flex flex-col gap-stack-sm pt-1">
<span class="font-title-md text-title-md text-on-surface leading-none">Confirmed by Vendor</span>
<span class="font-body-md text-body-md text-on-surface-variant">12:48 PM</span>
</div>
</div>
<div class="flex gap-stack-lg w-full items-start group relative">
<div class="absolute -inset-4 bg-surface-container-high rounded-2xl -z-10 opacity-50 scale-95 transition-transform duration-300"></div>
<div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center shrink-0 shadow-lg ring-4 ring-primary-container/20">
<div class="w-3 h-3 bg-on-primary-container rounded-full animate-pulse"></div>
</div>
<div class="flex flex-col gap-stack-sm pt-1 w-full">
<span class="font-title-md text-title-md text-on-primary-container leading-none">Preparing</span>
<span class="font-body-md text-body-md text-on-surface-variant">Estimated ready: 1:15 PM</span>
<div class="mt-stack-md bg-surface rounded-xl p-stack-md flex gap-stack-md items-center shadow-sm w-full max-w-sm">
<div class="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center shrink-0 relative overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center" data-alt="A warm, overhead shot of a stainless steel container filled with rich, dark red rajma (kidney bean curry) simmering gently. Soft, natural sunlight from a window illuminates the textured surface. The aesthetic is clean, appetizing, and tactile, focusing on the fresh ingredients." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVqhHcjSwhNFNJ17ttNnpbmnw_4Pa8NW4VlO-dBYTcftjzlf6gSlf53oxbuQCpASIChS9rg-140BSwohzE_uso6OLJ1IJnskyXXoCmGyluFoglHrHaKKmB5d9ORnOdxYu3x-Oi1d1iJrEKijWLOqEYTxUSmbHB47-Z05EQITMRV_Y0Hv_6O_07KrQ2XaqPCRmioNig7Hv25o8iLjGZdA8UXrBGi1vONKPwIY1FmhUeUWZzYidgdhcS')"></div>
</div>
<div class="flex flex-col w-full">
<div class="flex justify-between items-center w-full">
<span class="font-label-md text-label-md text-on-surface">Rajma Chawal</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">x2</span>
</div>
<span class="font-body-md text-body-md text-on-surface-variant">₹160</span>
</div>
</div>
</div>
</div>
<div class="flex gap-stack-lg w-full items-start group opacity-50">
<div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center shrink-0">
<div class="w-2 h-2 bg-on-surface-variant rounded-full"></div>
</div>
<div class="flex flex-col gap-stack-sm pt-1">
<span class="font-title-md text-title-md text-on-surface-variant leading-none">Ready for Pickup</span>
</div>
</div>
<div class="flex gap-stack-lg w-full items-start group opacity-50">
<div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center shrink-0">
<div class="w-2 h-2 bg-on-surface-variant rounded-full"></div>
</div>
<div class="flex flex-col gap-stack-sm pt-1">
<span class="font-title-md text-title-md text-on-surface-variant leading-none">Completed</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
<div class="bg-surface-container rounded-3xl p-stack-lg flex flex-col gap-stack-md shadow-sm">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Pickup Location</span>
<div class="flex items-center gap-stack-md">
<div class="w-14 h-14 rounded-full bg-surface-variant shrink-0 relative overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center" data-alt="A portrait of a friendly Indian woman in her late 40s wearing a clean apron over a simple cotton sari. She is standing in a brightly lit, small home kitchen. Her expression is warm and welcoming. Natural light." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVIgK3wvGMEImqIhh7zfIwc2Pk44sIlGWKG5DgzxggbuGIUJoNMQBX7pWqG7O0NxukMBcNdObn-rk5t_WusWXZAwojLcqDrsI4zaNm7UjzRd4cPLw53PoG1tUfHfSyjTndv8r7Ckk9TwKbQNSqrqze9RxJvWwAN6mbgJ3_Ad_nWnwN-QeF1kH2-uMDeiC3ivfnn5KVPsTpvVg60234CYIOypQlosiM3ndXHIVGaFyCsIW_E78-gnVz')"></div>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-surface">Anjali's Kitchen</span>
<span class="font-body-md text-body-md text-on-surface-variant">Building B, Apt 402</span>
</div>
</div>
<div class="h-[1px] w-full bg-outline-variant/30 my-base"></div>
<div class="flex gap-stack-md mt-auto">
<button class="flex-1 bg-surface py-stack-md px-gutter rounded-xl flex items-center justify-center gap-base hover:bg-surface-container-highest transition-colors group shadow-sm">
<span class="material-symbols-outlined text-primary text-[20px] group-hover:scale-110 transition-transform">call</span>
<span class="font-label-md text-label-md text-on-surface">Call</span>
</button>
<button class="flex-1 bg-primary py-stack-md px-gutter rounded-xl flex items-center justify-center gap-base hover:bg-primary-container transition-colors shadow-sm active:scale-95 duration-200">
<span class="material-symbols-outlined text-on-primary text-[20px]">directions</span>
<span class="font-label-md text-label-md text-on-primary">Directions</span>
</button>
</div>
</div>
<div class="bg-surface-container rounded-3xl overflow-hidden shadow-sm h-64 md:h-auto min-h-[250px] relative">
<div class="w-full h-full bg-cover bg-center absolute inset-0" data-location="Bhandup West, Mumbai" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmgYv87M6ZS82y69BJ8oD6zbVR1vQIIfN3GZP9eA_X_BJjPdvMx3CUodqBSO0EJ2GMh8mDMYVXh5R-CmHmLdpsHdeWJvcisZ7niwMrbo-cgEHEQtiNqmbgRmqouaOToUe_0hYTrtUGRoBXJWOdi4PJKLTiHUhZnLzDHCRIWCRY8j7p370GZaXuwmYtAWnjTGzY88nlpaIgKbOpMmStX8UjVA2XDBnc0I4rCXsW4ALVWFgUCpbs6niN')"></div>
<div class="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent pointer-events-none flex flex-col justify-end p-stack-lg">
<span class="font-label-sm text-label-sm text-on-surface bg-surface/80 backdrop-blur-md px-stack-md py-base rounded-full inline-flex self-start items-center gap-base shadow-sm">
<span class="w-2 h-2 rounded-full bg-primary"></span>
                        450m away
                    </span>
</div>
</div>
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
