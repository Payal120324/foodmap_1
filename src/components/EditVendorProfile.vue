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
    <header class="fixed top-0 inset-x-0 z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe"><div class="h-16 px-container-margin flex items-center justify-between"><div class="flex items-center gap-stack-md"><button class="w-11 h-11 -ml-2 flex items-center justify-center text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors" onclick="history.back()"><span class="material-symbols-outlined">arrow_back</span></button><h1 class="font-title-md text-title-md text-on-surface truncate">Vendor Profile</h1></div><div class="flex items-center gap-stack-sm"><button class="w-11 h-11 flex items-center justify-center text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors"><span class="material-symbols-outlined">share</span></button></div></div></header><main class="flex flex-col relative w-full pt-16 bg-surface min-h-screen"><div class="flex flex-col w-full relative">
<div class="px-container-margin py-stack-lg max-w-[1280px] mx-auto w-full">
<!-- 2-Column Desktop Grid Layout -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">

<!-- LEFT COLUMN: Identity & Location -->
<div class="flex flex-col gap-6">
<!-- 1. Header & Identity Section -->
<section class="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-variant flex flex-col sm:flex-row items-center gap-5">
<div class="relative group cursor-pointer shrink-0">
<img alt="Vendor Avatar" class="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shadow-sm ring-4 ring-surface-variant transition-transform duration-300 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUAKf21eybPUtwjXWS_WDPcM3KS176CUGgvq9K8tOR9nvREtDOtAIH3wvA0YQv6cNKpWqL-hDv_hxicHTJfpg3fJYeC-MBr5DDGUd5zeF3PPagp74DJ9-sxSew09ougUUFCmU7P-4Ce8i6LS6HlJCLLYB6TIxWUGpNIgv0PVtUx0vGt7CulFXqjZj3JdVIwzjRPc0QLiMAATn7yplewZF9vCw2IEg7qXhsjKuXymuCd9q6sdRqsf91"/>
<div class="absolute inset-0 bg-on-surface/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
<span class="material-symbols-outlined text-on-primary">photo_camera</span>
</div>
</div>
<div class="flex-1 space-y-3 w-full">
<div class="space-y-1 w-full relative">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase">Stall / Kitchen Name</label>
<input class="w-full bg-surface-container-low text-on-surface font-body-md text-[14px] rounded-lg px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Enter name..." type="text" value="Anjali's Kitchen"/>
</div>
<div class="space-y-1 w-full relative">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase">Vendor Type</label>
<div class="relative">
<select class="w-full appearance-none bg-surface-container-low text-on-surface font-body-md text-[14px] rounded-lg px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer">
<option value="home">Home Kitchen</option>
<option value="street">Street Food Stall</option>
<option value="tiffin">Tiffin Service</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">expand_more</span>
</div>
</div>
</div>
</section>

<!-- 2. Location & Availability Section -->
<section class="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-variant space-y-4">
<div class="flex items-center gap-2 pb-2.5 border-b border-surface-variant">
<span class="material-symbols-outlined text-primary text-[20px]">location_on</span>
<h2 class="font-title-md text-[16px] text-on-surface font-semibold">Location &amp; Hours</h2>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="space-y-3">
<div class="space-y-1 w-full relative">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase">Primary Pickup Location</label>
<input class="w-full bg-surface-container-low text-on-surface font-body-md text-[13px] rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Enter landmark..." type="text" value="Near Ruia College Gate, Bhandup West"/>
</div>
<div class="space-y-1">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase">Pin exact location</label>
<div class="w-full h-[110px] rounded-lg bg-surface-variant relative overflow-hidden group cursor-crosshair">
<div class="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCubsSyD0Fod9bZYxvRHvAK3ZUhZ-AMJacvXAbd8D2VONChANCkazva1zVJ-s_IlwafLDNFjq8v74DQJ1hOEGVDBrwtGsPXGBqDJeqrWjYWwjJJ7zvs7ejb9ogNpTAYqhL4yYwX43nSJv8BFY390jATTrCE21cueQumec9cJ0huGvWji-voc3E-2-NhzWzVk_VITt91xFCfYN-EXWevSJo10v2zfuNXbCvjDFm1Ysg6fxYtqR-cHP9R')"></div>
<button class="absolute bottom-2 right-2 bg-surface text-on-surface text-[11px] font-label-sm px-2.5 py-1 rounded-full shadow-md hover:bg-surface-variant transition-colors flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">my_location</span>
Update Pin
</button>
</div>
</div>
</div>
<div class="space-y-3 bg-surface-container-low p-3.5 rounded-xl border border-surface-variant/40">
<div class="flex items-center justify-between pb-2 border-b border-outline-variant/30">
<span class="font-label-md text-[13px] text-on-surface font-semibold">Operating Hours</span>
<label class="relative inline-flex items-center cursor-pointer">
<input checked="" class="sr-only peer" type="checkbox"/>
<div class="w-9 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary shadow-inner"></div>
</label>
</div>
<div class="space-y-2">
<div class="flex items-center justify-between gap-2">
<div class="flex-1 space-y-1 relative">
<label class="font-label-sm text-[10px] text-on-surface-variant tracking-wider uppercase">Opens</label>
<input class="w-full bg-surface text-on-surface font-body-md text-[13px] rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer" type="time" value="08:00"/>
</div>
<span class="text-on-surface-variant mt-4 material-symbols-outlined text-[18px]">arrow_forward</span>
<div class="flex-1 space-y-1 relative">
<label class="font-label-sm text-[10px] text-on-surface-variant tracking-wider uppercase">Closes</label>
<input class="w-full bg-surface text-on-surface font-body-md text-[13px] rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer" type="time" value="20:00"/>
</div>
</div>
<p class="font-label-sm text-[11px] text-on-surface-variant pt-1 flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">info</span>
Visible to customers on your profile.
</p>
</div>
</div>
</div>
</section>
</div>

<!-- RIGHT COLUMN: Trust, Bio & Actions (Upper Right) -->
<div class="flex flex-col gap-6">
<!-- 3. Trust & Hygiene Section -->
<section class="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-variant space-y-4">
<div class="flex items-center gap-2 pb-2.5 border-b border-surface-variant">
<span class="material-symbols-outlined text-primary text-[20px]">verified_user</span>
<h2 class="font-title-md text-[16px] text-on-surface font-semibold">Trust &amp; Experience</h2>
</div>
<div class="space-y-3">
<div class="space-y-1 w-full relative">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase">Experience</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]">history</span>
<input class="w-full pl-9 bg-surface-container-low text-on-surface font-body-md text-[14px] rounded-lg px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="E.g., Cooking for 10 years..." type="text" value="Selling since 2022"/>
</div>
</div>
<div class="bg-primary/5 border border-primary/20 rounded-xl p-3 flex gap-3 items-start cursor-pointer group" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked;">
<div class="pt-0.5 relative flex items-center justify-center">
<input checked="" class="peer appearance-none w-4 h-4 border-2 border-primary rounded bg-surface checked:bg-primary transition-colors cursor-pointer" type="checkbox"/>
<span class="material-symbols-outlined absolute text-on-primary text-[14px] pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
</div>
<div class="flex-1 space-y-0.5">
<p class="font-body-md text-[13px] text-on-surface font-medium group-hover:text-primary transition-colors">I follow standard food safety and hygiene practices.</p>
<p class="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1 bg-surface-variant/50 w-fit px-2 py-0.5 rounded-full">
<span class="material-symbols-outlined text-[12px]">gavel</span>
Self-declared • Not verified by platform
</p>
</div>
</div>
</div>
</section>

<!-- 4. About / Bio Section -->
<section class="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-variant space-y-3 flex flex-col">
<div class="flex items-center gap-2 pb-2.5 border-b border-surface-variant">
<span class="material-symbols-outlined text-primary text-[20px]">auto_stories</span>
<h2 class="font-title-md text-[16px] text-on-surface font-semibold">Vendor Story</h2>
</div>
<div class="space-y-1 flex-1 flex flex-col relative">
<label class="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase flex justify-between">
Bio
<span class="normal-case opacity-70">124 / 300</span>
</label>
<textarea class="w-full flex-1 min-h-[100px] bg-surface-container-low text-on-surface font-body-md text-[13px] rounded-lg px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none" placeholder="Tell your neighborhood about your food...">I love sharing the meals I cook for my family with the neighborhood. Every dish is made with fresh ingredients and authentic homemade spices.</textarea>
</div>
</section>

<!-- 5. Actions (Save / Cancel) -->
<div class="flex items-center justify-end gap-3 pt-1">
<button class="w-full sm:w-auto px-6 py-2.5 rounded-full font-label-md text-[14px] font-semibold text-secondary border border-secondary-fixed bg-transparent hover:bg-surface-variant/30 active:scale-95 transition-all">
Cancel
</button>
<button class="w-full sm:w-auto px-7 py-2.5 rounded-full font-label-md text-[14px] font-semibold text-on-primary bg-primary shadow-md hover:bg-primary/90 hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">save</span>
Save Changes
</button>
</div>
</div>

</div>
</div>
</div></main>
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
