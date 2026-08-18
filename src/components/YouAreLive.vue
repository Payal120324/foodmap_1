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
function viewListing() {
  router.push('/new-order')
}

function postAnother() {
  router.push('/post-new-food')
}
</script>


<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><RouterLink to="/vendor-dashboard" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="home" href="#">Home</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><RouterLink to="/new-order" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</RouterLink><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><RouterLink  to="/edit-vendor-profile" class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</RouterLink></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full justify-center items-center px-container-margin py-section-gap relative min-h-[calc(100vh-80px)]">
<div class="absolute inset-0 bg-gradient-to-b from-primary-container/20 to-transparent pointer-events-none"></div>
<div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
<div class="relative flex flex-col items-center max-w-lg w-full text-center z-10">
<div class="relative w-32 h-32 mb-stack-lg flex items-center justify-center">
<div class="absolute inset-0 bg-primary/20 rounded-full animate-ping" style="animation-duration: 3s;"></div>
<div class="absolute inset-4 bg-primary/40 rounded-full animate-pulse"></div>
<div class="relative z-10 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
<span class="material-symbols-outlined text-[48px] text-on-primary">campaign</span>
</div>
</div>
<h1 class="font-display-lg text-display-lg text-on-surface mb-stack-sm tracking-tight">You're Live!</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-md">
            Your <span class="font-medium text-on-surface">Rajma Chawal</span> is now visible to people nearby in Bhandup West.
        </p>
<div class="w-full bg-surface-container-high rounded-xl p-stack-md flex flex-row items-center justify-between mb-section-gap shadow-sm">
<div class="flex flex-col text-left">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-stack-sm">Listing Details</span>
<div class="flex items-center gap-stack-sm font-label-md text-label-md text-on-surface">
<span class="material-symbols-outlined text-[18px] text-primary">restaurant</span>
                     12 Portions
                     <span class="w-1 h-1 bg-outline-variant rounded-full mx-stack-sm"></span>
<span class="material-symbols-outlined text-[18px] text-primary">schedule</span>
                     Ready Now
                </div>
</div>
<div class="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center" data-location="Bhandup West, Mumbai" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCgE4_jGgE6i74KRetcB9-CHnvrSCKjTpSpayrZD4DGUQVukv-UAyY8L_cW2Nfn-DDWvv5ujM4mrID0v3aJiR2YuF4zwx3Uvf-C0cpKhvoVWtDksnrz0ZVpyrggTOn0idWFSAvSUk3xd-yw9KS0AIkQefEOlF8aFv-m2_EbJ8A_ReXXS0wHaxlcwf1wWGwnBTNMQT84gZHNrTuC9n7ggJmPYXozDsQA2FY5MNg9YyGPExioCbBlcjqk')"></div>
</div>
<div class="flex flex-col sm:flex-row gap-gutter w-full">
<button   @click="viewListing" class="flex-1 py-stack-md px-gutter bg-primary text-on-primary rounded-lg font-label-md text-label-md shadow-md shadow-primary/20 hover:bg-surface-tint transition-all active:scale-95 flex items-center justify-center gap-stack-sm" data-path="listings" onclick="window.location.href='#'">
<span class="material-symbols-outlined text-[20px]">visibility</span>
                View Listing
            </button>
<button @click="postAnother" class="flex-1 py-stack-md px-gutter bg-surface-container-high text-on-surface rounded-lg font-label-md text-label-md hover:bg-surface-container-highest transition-all active:scale-95 flex items-center justify-center gap-stack-sm" data-path="dashboard" onclick="window.location.href='#'">
<span class="material-symbols-outlined text-[20px]">add_circle</span>
                Post Another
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
