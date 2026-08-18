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
function goToPostNewFood() {
  router.push('/post-new-food')
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"><div class="p-stack-lg flex items-center gap-base"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold"><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold" data-path="home" href="#"><span class="material-symbols-outlined mr-gutter">home</span><span class="font-label-md">Home</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="explore" href="#"><span class="material-symbols-outlined mr-gutter">explore</span><span class="font-label-md">Explore</span></a><RouterLink
  to="/new-order" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="orders" href="#"><span class="material-symbols-outlined mr-gutter">receipt_long</span><span class="font-label-md">Orders</span></RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="notifications" href="#"><span class="material-symbols-outlined mr-gutter">notifications</span><span class="font-label-md">Notifications</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="profile" href="#">
      <span class="material-symbols-outlined mr-gutter">person</span><span class="font-label-md">Profile</span></a></nav><div class="px-base py-stack-lg border-t border-outline-variant/20 space-y-stack-sm"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="settings" href="#"><span class="material-symbols-outlined mr-gutter">settings</span><span class="font-label-md">Help &amp; Settings</span></a><div class="flex items-center gap-gutter px-gutter py-stack-md mt-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider">Resident</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/80 backdrop-blur-xl z-40 flex items-center px-container-margin justify-between"><div class="flex-1 max-w-xl mx-auto"><div class="flex items-center bg-surface-container-high/50 rounded-full px-gutter py-base border border-outline-variant/30 hover:border-primary/40 transition-colors cursor-pointer">
        <span class="material-symbols-outlined text-primary mr-base">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span></button><div class="h-8 w-[1px] bg-outline-variant/50 mx-base"></div><RouterLink  to="/edit-vendor-profile"  class="flex items-center gap-base bg-secondary-container/50 px-gutter py-base rounded-full cursor-pointer hover:bg-secondary-container transition-all"><span class="material-symbols-outlined text-on-secondary-container text-[20px]">user_circle</span><span class="font-label-md text-on-secondary-container">Vendor Profile</span><span class="material-symbols-outlined text-on-secondary-container">expand_more</span></RouterLink></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full">
<div class="flex flex-col gap-section-gap px-container-margin pb-section-gap max-w-5xl mx-auto w-full">
<!-- Header & Primary CTA Section -->
<section class="flex flex-col gap-stack-lg relative z-10 w-full mt-container-margin">
<!-- Greeting -->
<div class="flex items-start justify-between w-full">
<div class="flex flex-col">
<h1 class="font-display-lg text-on-surface tracking-tight">Good evening, Anjali</h1>
<p class="font-body-lg text-on-surface-variant mt-stack-sm">What are you selling today?</p>
</div>
<!-- Vendor Avatar -->
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-sm shrink-0 bg-surface-container-high ring-4 ring-surface">
<img alt="Vendor Avatar" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7wDIoGJm_Cr6AZSK0WxPtIujNtVJjLfWUSiOVFepCBMeGw21iGJGihUUuoZ4oyOkZmLnvfHQ-NQHip4yQxaSk7kQyk2MfhQvdFGIhjH0QaGAkjQq1dvGPfpM6XRtiTJzn_YvEMY4_Wed8MpJXk3N7xG4s24_LkAA2qwuq9IE565hqln-Os9nqwx-xLU281DDrA3eY_RXWglYBoHmcm8l9jhad13UYd1ZAGj6sbzjujVKsoWBco_sZ">
</div>
</div>
<!-- Hero Post CTA -->
<button class="group relative w-full overflow-hidden rounded-[24px] bg-primary text-on-primary shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[0.99] active:scale-[0.98] p-stack-lg sm:p-section-gap flex flex-col sm:flex-row items-center justify-center gap-stack-lg text-center sm:text-left min-h-[180px] cursor-pointer">
<!-- Decorative background layer -->
<div class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:24px_24px] mix-blend-overlay pointer-events-none"></div>
<div class="absolute -right-12 -top-12 w-64 h-64 bg-on-primary opacity-5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700 ease-out"></div>
<div   @click.stop="goToPostNewFood" class="w-20 h-20 rounded-full bg-on-primary/15 flex items-center justify-center shrink-0 backdrop-blur-md shadow-inner relative z-10 group-hover:bg-on-primary/20 transition-colors">
<span class="material-symbols-outlined text-[40px] text-on-primary font-light">add</span>
</div>
<div class="flex flex-col relative z-10">
<span class="font-display-lg text-on-primary text-[32px] sm:text-[40px] leading-none">Post food</span>
<span class="font-body-lg text-on-primary/80 mt-stack-sm font-medium">Share what's ready right now.</span>
</div>
</button>
</section>
<!-- Active Listings Section -->
<section class="flex flex-col gap-stack-lg relative z-10 w-full mt-stack-lg">
<div class="flex items-center justify-between">
<h2 class="font-headline-lg text-on-surface">Your food today</h2>
<div class="flex items-center gap-base text-on-surface-variant bg-surface-container px-gutter py-base rounded-full shadow-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="font-label-sm uppercase tracking-wider">Live</span>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-container-margin w-full">
<!-- Listing Card 1 -->
<div class="flex flex-col bg-surface-container-lowest rounded-[20px] shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
<div class="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A close-up, mouth-watering top-down shot of authentic Indian Rajma Chawal (kidney bean curry poured over steamed basmati rice) in a rustic ceramic bowl. Garnished with fresh green cilantro and finely sliced red onions. Set against a warm, dark wooden table background with soft, natural window lighting highlighting the rich, thick texture of the gravy." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsZbmtnStN4OT2NxUjXQmC9WNmt3ko013TBCN-su0VdJyZvCfMFUoE_wOO5QcweKGznQqsT59GfszZxu2WuE9Sx81M_p-aFVwO1IWxCV8DnZZ2KmCuA2GRupbFXo073snkczoLmon5MboSFqibXc4qsK9JEWXEwzP6aY4nkOIHjQHT_1elfgTIkLdYtxW5VepZya29yhbfaodtKOpRLQNxqzcRS2fVPXHtgtw9Gp4EUj3o-Hkaj7Nc">
<!-- Status Chip -->
<div class="absolute top-gutter left-gutter px-stack-md py-base bg-tertiary-container text-on-tertiary-container rounded-full font-label-sm flex items-center gap-base shadow-sm backdrop-blur-sm bg-opacity-90">
<span class="w-2 h-2 rounded-full bg-on-tertiary-container"></span>
                            6 portions left
                        </div>
</div>
<div class="p-gutter flex flex-col flex-1 gap-stack-md">
<div class="flex justify-between items-start gap-gutter">
<h3 class="font-title-md text-on-surface line-clamp-2 leading-tight">Authentic Punjabi Rajma Chawal</h3>
<span class="font-title-md text-primary shrink-0">₹120</span>
</div>
<p class="font-body-md text-on-surface-variant flex items-center gap-base">
<span class="material-symbols-outlined text-[18px]">schedule</span> Ready now
                        </p>
<!-- Actions -->
<div class="mt-auto pt-stack-md flex gap-base">
<button class="flex-1 py-stack-md px-gutter rounded-xl bg-surface-container text-on-surface font-label-md hover:bg-surface-variant transition-colors flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">edit</span> Edit
                            </button>
<button class="flex-1 py-stack-md px-gutter rounded-xl bg-secondary-container text-on-secondary-container font-label-md hover:bg-secondary-fixed transition-colors flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">sell</span> Mark sold out
                            </button>
</div>
</div>
</div>
<!-- Listing Card 2 -->
<div class="flex flex-col bg-surface-container-lowest rounded-[20px] shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
<div class="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A stack of perfectly golden-brown, crispy Aloo Parathas resting on a traditional thali plate. A dollop of melting white butter sits on the top paratha. Small metal katoris (bowls) containing fresh green mint chutney and thick curd are arranged beside it. Morning sunlight casts a warm, inviting glow, emphasizing the texture of the stuffed flatbread." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9loq5f3DeAN_7at5D5kkMwb96XqWwjFh2Fu8HiIHqZOOOl8lW56ZQWFkODdUyfnTjaXJlLpRpE5u-eUmPJciTOp2AWsk5TePK5XoCyVJqJQ-wrV-XsZAsiT6J3rz7LzXMN8M64YToEZc-zBy5BLfX-Ww5MIpFxAVzRIJthXEgBo4YpNdewqVnSpebJByMGIbWQKztSLT11wIR6rnCbnXO9MKrckv5qwlH2-y8VZSOI9YoEsTIPlww">
<!-- Status Chip -->
<div class="absolute top-gutter left-gutter px-stack-md py-base bg-surface text-on-surface rounded-full font-label-sm flex items-center gap-base shadow-sm backdrop-blur-sm bg-opacity-90">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            Ready in 15m
                        </div>
</div>
<div class="p-gutter flex flex-col flex-1 gap-stack-md">
<div class="flex justify-between items-start gap-gutter">
<h3 class="font-title-md text-on-surface line-clamp-2 leading-tight">Hot Aloo Paratha with Butter &amp; Curd</h3>
<span class="font-title-md text-primary shrink-0">₹80</span>
</div>
<p class="font-body-md text-on-surface-variant flex items-center gap-base">
<span class="material-symbols-outlined text-[18px]">inventory_2</span> 10 portions prepping
                        </p>
<!-- Actions -->
<div class="mt-auto pt-stack-md flex gap-base">
<button class="flex-1 py-stack-md px-gutter rounded-xl bg-surface-container text-on-surface font-label-md hover:bg-surface-variant transition-colors flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">edit</span> Edit
                            </button>
<button class="flex-1 py-stack-md px-gutter rounded-xl bg-secondary-container text-on-secondary-container font-label-md hover:bg-secondary-fixed transition-colors flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">sell</span> Mark sold out
                            </button>
</div>
</div>
</div>
</div>
</section>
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
