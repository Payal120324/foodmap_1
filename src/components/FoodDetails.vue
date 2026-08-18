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
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"><div class="p-stack-lg flex items-center gap-base"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="home" href="#"><span class="material-symbols-outlined mr-gutter">home</span><span class="font-label-md">Home</span></a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold" data-path="explore" href="#"><span class="material-symbols-outlined mr-gutter">explore</span><span class="font-label-md">Explore</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="orders" href="#"><span class="material-symbols-outlined mr-gutter">receipt_long</span><span class="font-label-md">Orders</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="notifications" href="#"><span class="material-symbols-outlined mr-gutter">notifications</span><span class="font-label-md">Notifications</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="profile" href="#"><span class="material-symbols-outlined mr-gutter">person</span><span class="font-label-md">Profile</span></a></nav><div class="px-base py-stack-lg border-t border-outline-variant/20 space-y-stack-sm"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="settings" href="#"><span class="material-symbols-outlined mr-gutter">settings</span><span class="font-label-md">Help &amp; Settings</span></a><div class="flex items-center gap-gutter px-gutter py-stack-md mt-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider">Resident</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/80 backdrop-blur-xl z-40 flex items-center px-container-margin justify-between"><div class="flex-1 max-w-xl mx-auto"><div class="flex items-center bg-surface-container-high/50 rounded-full px-gutter py-base border border-outline-variant/30 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span></button><div class="h-8 w-[1px] bg-outline-variant/50 mx-base"></div><div class="flex items-center gap-base bg-secondary-container/50 px-gutter py-base rounded-full cursor-pointer hover:bg-secondary-container transition-all"><span class="material-symbols-outlined text-on-secondary-container text-[20px]">supervised_user_circle</span><span class="font-label-md text-on-secondary-container">Resident Mode</span><span class="material-symbols-outlined text-on-secondary-container">expand_more</span></div></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-[calc(100vh-80px)] overflow-hidden">
<div class="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
<!-- Left Column: Editorial Image Focus -->
<div class="lg:w-[60%] lg:h-full h-[45vh] relative flex-shrink-0 z-10 shadow-xl lg:shadow-2xl">
<div class="bg-cover bg-center w-full h-full absolute inset-0" data-alt="Close up, high quality editorial food photography of a comforting bowl of Rajma Chawal (kidney bean curry and rice) garnished with fresh cilantro and a lemon wedge, sitting on a rustic wooden table. Warm, natural window lighting creating soft shadows, highlighting the rich deep red-brown color of the curry against the white rice. Inviting, tactile, and home-cooked aesthetic." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcCn3i8k4gYk-jLV5MXuqSONW-8QpGOpQ4yYcs-5HUarOFUR1kCq3boeWmwl-f7Seo8MV5gGPaYolyo8w_lFVLtdBGN11e9huwwnLqF4wUGtqAbHcuebFi79m5evx_bXkagJMfR6xqZSl0A3UhdKsMtGL_SyAxPz6EhwbTtY7oWANHjY08Msx9WdC5GF0cpXi4h-eS9GA4sfMmh7CCZv7Lu_elTf3lY2oNae4dUF5Fxdr0ktu3Ed5C')"></div>
<!-- Gradient overlay for subtle text readability at bottom -->
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
<!-- Overlay badges/pills -->
<div class="absolute top-container-margin left-container-margin flex flex-wrap gap-base">
<div class="bg-surface/90 backdrop-blur-md px-gutter py-base rounded-full shadow-sm flex items-center gap-stack-sm border border-outline-variant/20">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="font-label-md text-on-surface">Ready now</span>
</div>
</div>
<div class="absolute bottom-container-margin left-container-margin right-container-margin flex justify-between items-end">
<div>
<span class="font-label-md text-on-primary bg-on-surface/50 backdrop-blur-sm px-base py-[2px] rounded uppercase tracking-wider mb-stack-sm inline-block">Home Kitchen</span>
<h1 class="font-display-lg text-display-lg text-on-primary text-shadow-sm leading-none drop-shadow-md">Rajma Chawal</h1>
</div>
<div class="bg-surface text-on-surface px-gutter py-base rounded-lg shadow-md border-b-2 border-primary">
<span class="font-headline-lg text-headline-lg text-primary tracking-tight">₹80</span>
</div>
</div>
</div>
<!-- Right Column: Content & Actions -->
<div class="lg:w-[40%] flex flex-col bg-surface overflow-y-auto z-20 shadow-[-8px_0_24px_rgba(0,0,0,0.03)] relative">
<!-- Ambient background decoration -->
<div class="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-fixed-dim/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
<div class="flex-1 p-section-gap flex flex-col gap-section-gap max-w-xl mx-auto w-full">
<!-- Live Status & Meta -->
<div class="flex flex-col gap-stack-lg">
<div class="flex items-center gap-gutter p-stack-md bg-secondary-container rounded-xl">
<div class="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary relative">
<span class="material-symbols-outlined text-[20px]">local_dining</span>
<span class="absolute -top-1 -right-1 flex h-3 w-3">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-secondary-container">6 portions left</span>
<span class="font-label-md text-label-md text-on-secondary-container/70">Posted 4 min ago</span>
</div>
</div>
<!-- Distance Matrix -->
<div class="grid grid-cols-2 gap-stack-md">
<div class="bg-surface-container-lowest p-stack-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-stack-sm">
<span class="material-symbols-outlined text-tertiary">near_me</span>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Distance</span>
<span class="font-title-md text-title-md text-on-surface">420 m away</span>
</div>
<div class="bg-surface-container-lowest p-stack-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-stack-sm">
<span class="material-symbols-outlined text-tertiary">schedule</span>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Pickup Window</span>
<span class="font-title-md text-title-md text-on-surface">Until 2:30 PM</span>
</div>
</div>
</div>
<!-- Divider -->
<div class="h-[1px] w-full bg-outline-variant/40"></div>
<!-- Vendor Profile -->
<div class="flex flex-col gap-stack-lg relative">
<h2 class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest [writing-mode:vertical-rl] absolute -left-8 top-0 h-full text-center rotate-180 opacity-50">Maker Profile</h2>
<div class="flex items-start gap-gutter">
<img class="w-16 h-16 rounded-full object-cover shadow-sm border-2 border-surface" data-alt="Portrait of a warm, smiling middle-aged Indian woman in a neat apron standing in her clean home kitchen. Soft natural lighting, trustworthy and authentic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXHvOOaxRk1RTx5f9fgfZxlD5KtSQeY6Y-E-UtuY7CFOvM7fnd8M-wLNrUYJ6trZ-S9NKnPeBtzOeDPT6EWCY_QRk2R8urEhel5LbXu-wCIWj9N9xWPLPjfey3pCrDLY3maZuv80fop3HnShCbh2tNEIyiiYGQZ9XOGkZJIT0aUeHCDGus91jzMkYb-CGK_nAWdHFW55kWf1Vxk1A2eqNehGUkobVIrT8ks78Z1R43lSVceuBs5SuG">
<div class="flex flex-col gap-stack-sm flex-1">
<div class="flex items-center justify-between">
<span class="font-title-md text-title-md text-on-surface">Anjali's Kitchen</span>
<div class="flex items-center bg-surface-container-high px-base py-[2px] rounded-md gap-1">
<span class="material-symbols-outlined text-[14px] text-primary" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-label-md text-label-md text-on-surface">4.8</span>
</div>
</div>
<div class="flex items-center gap-stack-sm">
<span class="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">thumb_up</span> 36 regulars
                 </span>
<span class="text-on-surface-variant/40">•</span>
<span class="font-label-md text-label-md text-on-surface-variant">Since 2022</span>
</div>
</div>
</div>
<!-- Trust Signals -->
<div class="flex items-center gap-gutter text-on-surface-variant font-label-md text-label-md bg-surface-container-lowest p-stack-md rounded-lg border border-outline-variant/20 border-dashed">
<span class="material-symbols-outlined text-secondary">verified_user</span>
<span>Hygiene: Self-declared Home Kitchen</span>
</div>
</div>
</div>
<!-- Bottom Action Bar (Sticky) -->
<div class="sticky bottom-0 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/20 p-container-margin shadow-[0_-10px_40px_rgba(0,0,0,0.05)] flex flex-col gap-stack-md">
<button class="w-full bg-primary hover:bg-primary/90 text-on-primary font-title-md text-title-md py-stack-lg rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-gutter relative overflow-hidden group">
<span class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
<span>Reserve Portion</span>
<span class="material-symbols-outlined">arrow_forward</span>
</button>
<div class="flex gap-gutter">
<button class="flex-1 bg-surface-container-lowest border border-outline text-on-surface font-label-md text-label-md py-stack-md rounded-lg shadow-sm hover:bg-surface-container-high transition-colors active:scale-[0.98] flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">directions</span>
            Directions
          </button>
<button class="flex-1 bg-surface-container border border-transparent text-on-surface font-label-md text-label-md py-stack-md rounded-lg hover:bg-surface-container-high transition-colors active:scale-[0.98] flex items-center justify-center gap-base">
<span class="material-symbols-outlined text-[18px]">favorite</span>
            Save
          </button>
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

@keyframes shimmer {
    100% {
      transform: translateX(100%);
    }
  }
</style>
