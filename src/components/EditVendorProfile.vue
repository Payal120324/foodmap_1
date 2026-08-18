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
<div class="px-container-margin py-stack-lg max-w-[800px] mx-auto w-full space-y-section-gap">
<!-- Header Section -->
<section class="flex flex-col md:flex-row items-center gap-stack-lg">
<div class="relative group cursor-pointer shrink-0">
<img alt="Vendor Avatar" class="w-32 h-32 rounded-full object-cover shadow-sm ring-4 ring-surface-variant transition-transform duration-300 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUAKf21eybPUtwjXWS_WDPcM3KS176CUGgvq9K8tOR9nvREtDOtAIH3wvA0YQv6cNKpWqL-hDv_hxicHTJfpg3fJYeC-MBr5DDGUd5zeF3PPagp74DJ9-sxSew09ougUUFCmU7P-4Ce8i6LS6HlJCLLYB6TIxWUGpNIgv0PVtUx0vGt7CulFXqjZj3JdVIwzjRPc0QLiMAATn7yplewZF9vCw2IEg7qXhsjKuXymuCd9q6sdRqsf91"/>
<div class="absolute inset-0 bg-on-surface/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
<span class="material-symbols-outlined text-on-primary">photo_camera</span>
</div>
</div>
<div class="flex-1 space-y-stack-md w-full">
<div class="space-y-stack-sm w-full relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Stall / Kitchen Name</label>
<input class="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Enter name..." type="text" value="Anjali's Kitchen"/>
</div>
<div class="space-y-stack-sm w-full relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Vendor Type</label>
<div class="relative">
<select class="w-full appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer">
<option value="home">Home Kitchen</option>
<option value="street">Street Food Stall</option>
<option value="tiffin">Tiffin Service</option>
</select>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
</div>
</section>
<!-- Location & Availability Section -->
<section class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm space-y-stack-lg">
<div class="flex items-center gap-stack-sm pb-stack-sm border-b border-surface-variant">
<span class="material-symbols-outlined text-primary">location_on</span>
<h2 class="font-title-md text-title-md text-on-surface">Location &amp; Hours</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
<div class="space-y-stack-md">
<div class="space-y-stack-sm w-full relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Primary Pickup Location</label>
<input class="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Enter landmark..." type="text" value="Near Ruia College Gate, Bhandup West"/>
</div>
<div class="space-y-stack-sm">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Pin exact location</label>
<div class="w-full h-[140px] rounded-lg bg-surface-variant relative overflow-hidden group cursor-crosshair" data-location="Ruia College, Bhandup West, Mumbai" style="">
<div class="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" data-alt="A stylized, top-down map interface showing a neighborhood grid with soft, warm pastel colors. A vibrant deep coral (primary color) teardrop map marker is prominent in the center, casting a soft shadow on the streets below. The map style is minimal, vector-based, modern corporate with tactile warmth." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCubsSyD0Fod9bZYxvRHvAK3ZUhZ-AMJacvXAbd8D2VONChANCkazva1zVJ-s_IlwafLDNFjq8v74DQJ1hOEGVDBrwtGsPXGBqDJeqrWjYWwjJJ7zvs7ejb9ogNpTAYqhL4yYwX43nSJv8BFY390jATTrCE21cueQumec9cJ0huGvWji-voc3E-2-NhzWzVk_VITt91xFCfYN-EXWevSJo10v2zfuNXbCvjDFm1Ysg6fxYtqR-cHP9R')"></div>
<button class="absolute bottom-2 right-2 bg-surface text-on-surface text-label-sm px-3 py-1.5 rounded-full shadow-md hover:bg-surface-variant transition-colors flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">my_location</span>
                     Update Pin
                   </button>
</div>
</div>
</div>
<div class="space-y-stack-md bg-surface-container p-stack-md rounded-lg">
<div class="flex items-center justify-between pb-stack-sm border-b border-outline-variant">
<span class="font-label-md text-label-md text-on-surface font-semibold">Operating Hours</span>
<label class="relative inline-flex items-center cursor-pointer">
<input checked="" class="sr-only peer" type="checkbox"/>
<div class="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
</label>
</div>
<div class="space-y-stack-sm">
<div class="flex items-center justify-between gap-stack-md">
<div class="flex-1 space-y-stack-sm relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Opens</label>
<input class="w-full bg-surface text-on-surface font-body-md text-body-md rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer" type="time" value="08:00"/>
</div>
<span class="text-on-surface-variant mt-6 material-symbols-outlined">arrow_forward</span>
<div class="flex-1 space-y-stack-sm relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Closes</label>
<input class="w-full bg-surface text-on-surface font-body-md text-body-md rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer" type="time" value="20:00"/>
</div>
</div>
<p class="font-label-sm text-label-sm text-on-surface-variant pt-2 flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">info</span>
                 Visible to customers on your profile.
               </p>
</div>
</div>
</div>
</section>
<!-- Trust & Bio Section -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-section-gap">
<!-- Trust & Hygiene -->
<section class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm space-y-stack-lg">
<div class="flex items-center gap-stack-sm pb-stack-sm border-b border-surface-variant">
<span class="material-symbols-outlined text-primary">verified_user</span>
<h2 class="font-title-md text-title-md text-on-surface">Trust &amp; Experience</h2>
</div>
<div class="space-y-stack-lg">
<div class="space-y-stack-sm w-full relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">Experience</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">history</span>
<input class="w-full pl-10 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="E.g., Cooking for 10 years..." type="text" value="Selling since 2022"/>
</div>
</div>
<div class="bg-primary/5 border border-primary/20 rounded-lg p-stack-md flex gap-stack-md items-start cursor-pointer group" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked;">
<div class="pt-1 relative flex items-center justify-center">
<input checked="" class="peer appearance-none w-5 h-5 border-2 border-primary rounded bg-surface checked:bg-primary transition-colors cursor-pointer" type="checkbox"/>
<span class="material-symbols-outlined absolute text-on-primary text-[16px] pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
</div>
<div class="flex-1 space-y-1">
<p class="font-body-md text-body-md text-on-surface font-medium group-hover:text-primary transition-colors">I follow standard food safety and hygiene practices.</p>
<p class="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1 bg-surface-variant/50 w-fit px-2 py-0.5 rounded-full mt-1">
<span class="material-symbols-outlined text-[12px]">gavel</span>
                    Self-declared • Not verified by platform
                 </p>
</div>
</div>
</div>
</section>
<!-- About -->
<section class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm space-y-stack-lg flex flex-col">
<div class="flex items-center gap-stack-sm pb-stack-sm border-b border-surface-variant">
<span class="material-symbols-outlined text-primary">auto_stories</span>
<h2 class="font-title-md text-title-md text-on-surface">Vendor Story</h2>
</div>
<div class="space-y-stack-sm flex-1 flex flex-col relative">
<label class="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase flex justify-between">
              Bio
              <span class="normal-case opacity-70">124 / 300</span>
</label>
<textarea class="w-full flex-1 min-h-[140px] bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none" placeholder="Tell your neighborhood about your food...">I love sharing the meals I cook for my family with the neighborhood. Every dish is made with fresh ingredients and authentic homemade spices.</textarea>
</div>
</section>
</div>
<!-- Actions -->
<div class="pt-stack-lg flex flex-col-reverse sm:flex-row items-center justify-end gap-stack-md">
<button class="w-full sm:w-auto px-6 py-3 rounded-full font-label-md text-label-md font-semibold text-secondary border-2 border-secondary-fixed bg-transparent hover:bg-surface-variant/30 active:scale-95 transition-all">
          Cancel
       </button>
<button class="w-full sm:w-auto px-8 py-3 rounded-full font-label-md text-label-md font-semibold text-on-primary bg-primary shadow-md hover:bg-primary/90 hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">save</span>
          Save Changes
       </button>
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
