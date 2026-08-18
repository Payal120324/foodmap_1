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
function backToOrder() {
  router.push('/new-order')
}

function goToPostNewFood() {
  router.push('/post-new-food')
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><RouterLink to="/vendor-dashboard" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="home" href="#">Home</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><RouterLink to="/new-order" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><RouterLink   to="/edit-vendor-profile"  class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</RouterLink></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full justify-center items-center py-section-gap px-container-margin relative overflow-hidden bg-gradient-to-b from-surface to-background min-h-[calc(100vh-5rem)]">
<div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
<div class="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-container/30 rounded-full blur-[120px] pointer-events-none"></div>
<div class="w-full max-w-3xl z-10 flex flex-col items-center">
<div class="flex flex-col items-center text-center mb-section-gap opacity-0 translate-y-8 animate-[slideUpFade_0.6s_ease-out_forwards]">
<div class="w-24 h-24 bg-primary-container rounded-full flex items-center justify-center mb-stack-lg shadow-xl shadow-primary-container/20 relative group cursor-default">
<div class="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-50 group-hover:opacity-100 transition-opacity"></div>
<span class="material-symbols-outlined text-on-primary-container text-[48px] z-10 font-bold" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<h1 class="font-display-lg text-primary mb-stack-sm tracking-tight">Order Completed</h1>
<p class="font-body-lg text-on-surface-variant max-w-md">This order has been successfully completed. Great job nourishing the neighborhood.</p>
</div>
<div class="w-full grid grid-cols-1 md:grid-cols-12 gap-stack-lg mb-section-gap opacity-0 translate-y-8 animate-[slideUpFade_0.6s_ease-out_0.2s_forwards]">
<div class="md:col-span-7 flex flex-col gap-stack-lg">
<div class="bg-surface-container-lowest rounded-2xl p-stack-lg shadow-md shadow-on-surface/5 relative overflow-hidden group">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
<div class="flex justify-between items-start mb-stack-md relative z-10">
<div>
<span class="font-label-sm text-on-surface-variant uppercase tracking-widest block mb-stack-sm">Order Reference</span>
<h2 class="font-headline-lg text-on-surface">#FM1024</h2>
</div>
<div class="bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
<span class="font-label-md text-primary font-bold">Pickup</span>
</div>
</div>
<div class="h-px bg-outline-variant/30 w-full my-stack-md relative z-10"></div>
<div class="flex items-center gap-gutter mb-stack-md relative z-10">
<div class="w-16 h-16 rounded-xl bg-surface-container flex items-center justify-center shrink-0 overflow-hidden relative">
<img class="object-cover w-full h-full opacity-90 transition-opacity hover:opacity-100" data-alt="A comforting bowl of Rajma Chawal, rich kidney bean curry over steaming basmati rice, warm overhead lighting highlighting the texture and spices, warm color palette matching the primary brand colors." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAjVAPrH5uD3CcAlrdkJEtdIe-ahr7OrnlxwPvKc1ueuuc-0rsX9HKht13OAt1HC9r6r2NpgLhBH7IQtfziszqrJghZ-qKa9vu-j-MiOxwBCt0GqIyHOxH9G7iseK4YqUfhtaHoVNIeS3mYUKpU60-emuMvWN8P90Astk_b0jyPv3_dN21_hSQynSIGl6sHJj1obnYG-VsI9_f1RFs29h0h3NUmUPzWCibUtRsQN24R1A8S7lyZ6DE">
</div>
<div class="flex-1">
<h3 class="font-title-md text-on-surface leading-tight mb-1">Rajma Chawal <span class="text-on-surface-variant font-normal">x 2</span></h3>
<p class="font-label-md text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">person</span> Customer: Nikhil
              </p>
</div>
</div>
<div class="flex items-center gap-2 text-on-surface-variant font-label-md relative z-10 bg-surface-container-low p-2 rounded-lg w-fit mt-stack-md">
<span class="material-symbols-outlined text-[18px]">schedule</span>
<span>Completed: Today, 11:45 AM</span>
</div>
</div>
<div class="bg-surface-container-low rounded-2xl p-stack-lg shadow-sm">
<h3 class="font-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-md">Earnings Summary</h3>
<div class="space-y-stack-sm mb-stack-md font-body-md text-on-surface-variant">
<div class="flex justify-between items-center">
<span>Order Total</span>
<span>₹165</span>
</div>
<div class="flex justify-between items-center text-error">
<span>Platform Fee (3%)</span>
<span>-₹5</span>
</div>
</div>
<div class="h-px bg-outline-variant/30 w-full mb-stack-md"></div>
<div class="flex justify-between items-end">
<span class="font-label-md text-on-surface">You Earned</span>
<span class="font-headline-lg text-primary leading-none">₹160</span>
</div>
</div>
</div>
<div class="md:col-span-5 bg-surface-container rounded-2xl p-stack-lg shadow-sm flex flex-col">
<h3 class="font-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-lg">Order Lifecycle</h3>
<div class="relative flex-1 py-4">
<div class="absolute left-[19px] top-6 bottom-8 w-[2px] bg-outline-variant/30"></div>
<div class="absolute left-[19px] top-6 h-full w-[2px] bg-primary scale-y-100 origin-top animate-[growDown_1s_ease-out_0.5s_forwards]"></div>
<div class="space-y-stack-lg relative">
<div class="flex gap-gutter items-start opacity-50">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 z-10 border border-outline-variant/20 shadow-sm">
<span class="material-symbols-outlined text-[20px] text-on-surface-variant">receipt_long</span>
</div>
<div class="pt-2">
<p class="font-label-md text-on-surface-variant line-through">Order Received</p>
<p class="text-xs text-on-surface-variant/70">11:15 AM</p>
</div>
</div>
<div class="flex gap-gutter items-start opacity-50">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 z-10 border border-outline-variant/20 shadow-sm">
<span class="material-symbols-outlined text-[20px] text-on-surface-variant">thumb_up</span>
</div>
<div class="pt-2">
<p class="font-label-md text-on-surface-variant line-through">Accepted</p>
<p class="text-xs text-on-surface-variant/70">11:16 AM</p>
</div>
</div>
<div class="flex gap-gutter items-start opacity-50">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 z-10 border border-outline-variant/20 shadow-sm">
<span class="material-symbols-outlined text-[20px] text-on-surface-variant">skillet</span>
</div>
<div class="pt-2">
<p class="font-label-md text-on-surface-variant line-through">Preparing</p>
<p class="text-xs text-on-surface-variant/70">11:20 AM</p>
</div>
</div>
<div class="flex gap-gutter items-start opacity-50">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 z-10 border border-outline-variant/20 shadow-sm">
<span class="material-symbols-outlined text-[20px] text-on-surface-variant">storefront</span>
</div>
<div class="pt-2">
<p class="font-label-md text-on-surface-variant line-through">Ready for Pickup</p>
<p class="text-xs text-on-surface-variant/70">11:35 AM</p>
</div>
</div>
<div class="flex gap-gutter items-start group">
<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 z-10 shadow-md shadow-primary/30 relative">
<div class="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-30"></div>
<span class="material-symbols-outlined text-[20px] text-on-primary" style="font-variation-settings: 'FILL' 1;">done_all</span>
</div>
<div class="pt-2">
<p class="font-title-md text-on-surface">Completed</p>
<p class="font-label-sm text-primary">11:45 AM</p>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="w-full max-w-xl flex flex-col items-center gap-stack-md opacity-0 translate-y-8 animate-[slideUpFade_0.6s_ease-out_0.4s_forwards]">
<div class="flex flex-col sm:flex-row w-full gap-gutter">
<button @click="backToOrder" class="flex-1 bg-primary text-on-primary font-label-md py-4 px-6 rounded-xl shadow-md hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[20px]">list_alt</span>
          Back to Orders
        </button>
<button class="flex-1 bg-surface-container-high text-on-surface font-label-md py-4 px-6 rounded-xl hover:bg-surface-container-highest hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2">
          View Order Summary
        </button>
</div>
<button @click="goToPostNewFood" class="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 mt-stack-sm py-2 px-4 rounded-lg hover:bg-primary/5">
<span class="material-symbols-outlined text-[18px]">add</span> Post New Food
      </button>
</div>
</div>

</div></main></div>
  </div>
</template>

<style >
@keyframes slideUpFade {
      from {
        opacity: 0;
        transform: translateY(2rem);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes growDown {
      from { transform: scaleY(0); }
      to { transform: scaleY(1); }
    }

@keyframes slideUpFade {
      from {
        opacity: 0;
        transform: translateY(2rem);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes growDown {
      from { transform: scaleY(0); }
      to { transform: scaleY(1); }
    }
</style>
