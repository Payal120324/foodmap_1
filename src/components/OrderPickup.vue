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
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="home" href="#">Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-[calc(100vh-80px)]">
<div class="grid grid-cols-1 lg:grid-cols-12 h-full bg-background overflow-hidden relative">
<!-- Left Column: Map -->
<div class="lg:col-span-7 xl:col-span-8 relative h-[40vh] lg:h-full overflow-hidden order-2 lg:order-1">
<div class="w-full h-full bg-cover bg-center" data-alt="A detailed map view of a neighborhood in Mumbai, showing winding streets and blocks, viewed from above, clean cartography style with soft warm tones. A vibrant deep coral route line connects a glowing 'you are here' dot to an active vendor location pin labeled 'Anjali\'s Kitchen'. High-resolution, professional map design, modern corporate yet tactile style." data-location="Bhandup West, Mumbai" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFfHUL4JWMwiBEe31VrFZcI4-j7ZtOXY-hbq6AuniEOhsra2OGFxR98ejAe4_z_jm98YYWJ0DW9tkuruQwIVj6V89izucv7uncvV7u_PwkgbfBXm3VN-AqiEfOB7Wyh6ko3AHLI777gLBKTa5KQTjaHZ0g52h0PFlpDiMsSOYbmbGW62D8Q0K32mbetADsgzgM9j7n129nhUHAKh9GpwQE3HPR1cYtRDSshkDOnzVBkB_GwxOvOYDt')"></div>
<div class="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none lg:hidden"></div>
<!-- Map Floating Card -->
<div class="absolute bottom-stack-lg left-1/2 -translate-x-1/2 lg:left-stack-lg lg:-translate-x-0 bg-surface/95 backdrop-blur-md px-gutter py-base rounded-full shadow-lg flex items-center gap-base transition-transform hover:scale-[1.02]">
<div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
<span class="font-label-md text-on-surface">420 m away • ~6 min walk</span>
</div>
<!-- Floating Navigation -->
<button class="absolute top-stack-lg left-stack-lg bg-surface/90 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center shadow-md text-on-surface-variant hover:text-primary transition-colors z-10 lg:hidden">
<span class="material-symbols-outlined">arrow_back</span>
</button>
</div>
<!-- Right Column: Info Panel -->
<div class="lg:col-span-5 xl:col-span-4 h-full bg-surface overflow-y-auto order-1 lg:order-2 custom-scrollbar shadow-[-8px_0_24px_rgba(0,0,0,0.02)] z-10 relative">
<div class="p-container-margin lg:p-section-gap pb-32">
<a class="hidden lg:inline-flex items-center gap-base text-label-md text-on-surface-variant hover:text-primary transition-colors mb-stack-lg group" href="#">
<span class="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    View Order Status
                </a>
<div class="flex items-center gap-base mb-stack-lg">
<div class="px-3 py-1 rounded-full bg-primary-container/20 text-on-primary-container font-label-sm inline-flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        Preparing your order
                    </div>
</div>
<h1 class="font-display-lg text-headline-lg-mobile lg:text-display-lg text-on-surface tracking-tight mb-stack-sm">Pick up your order</h1>
<p class="font-body-lg text-on-surface-variant mb-section-gap max-w-[90%]">Your food is being prepared nearby. Here's where to collect it.</p>
<div class="space-y-stack-lg">
<!-- Section 1: Order Summary -->
<div class="bg-surface-container-lowest rounded-xl p-gutter shadow-sm transition-all hover:shadow-md relative overflow-hidden group">
<div class="absolute top-0 left-0 w-1 h-full bg-surface-container-highest group-hover:bg-primary transition-colors"></div>
<div class="flex justify-between items-start mb-stack-md">
<span class="font-label-sm text-on-surface-variant uppercase tracking-wider">Your order</span>
<span class="font-label-md text-on-surface bg-surface-container px-2 py-0.5 rounded">#FM1024</span>
</div>
<div class="flex items-center gap-gutter">
<div class="w-16 h-16 rounded-lg bg-surface-variant overflow-hidden shrink-0">
<img class="w-full h-full object-cover mix-blend-multiply" data-alt="A close-up shot of a steaming bowl of Rajma Chawal (kidney bean curry and rice), garnished with fresh coriander. Warm, appetizing lighting, rich colors, shot from directly above on a clean modern surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmrHBj2PysY42AFVloTG190wUjaSE1ma-tRdobSAOFy-eWYuQ50vtJTzV8fh1KZeIqM7GfpDw0Fjgr8MFxpM0G98S4mvk4rmS4T_hFEUMuy3nhvieT15JalNhXMA0iz42r7sy-BgSMeGaRHDEeMygLGI_T3JC4gw6MCjTOJWnQyhXh3NXurN2MIb7pd6Nm-CP8O-YDaxYif88jAw43VdxYeS_Gd-WFAXbwefS3Nfv8j4fh9nP9Hj2i">
</div>
<div class="flex-1 min-w-0">
<h3 class="font-title-md text-on-surface truncate">Rajma Chawal</h3>
<p class="font-body-md text-on-surface-variant mt-0.5">2 portions</p>
</div>
<div class="text-right">
<span class="font-headline-lg text-title-md text-primary block">₹160</span>
</div>
</div>
</div>
<!-- Section 2: Pickup From -->
<div class="bg-surface-container-low rounded-xl p-gutter">
<h3 class="font-label-sm text-on-surface-variant uppercase tracking-wider mb-stack-md">Pickup from</h3>
<div class="flex items-start gap-gutter">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined">storefront</span>
</div>
<div>
<h4 class="font-title-md text-on-surface flex items-center gap-2">
                                    Anjali's Kitchen
                                    <span class="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[10px] tracking-normal">Home Kitchen</span>
</h4>
<p class="font-body-md text-on-surface-variant mt-1">Bhandup West</p>
<div class="flex items-center gap-2 mt-stack-sm text-label-sm text-on-surface-variant">
<span class="material-symbols-outlined text-[16px]">directions_walk</span>
<span>420 m away</span>
</div>
</div>
</div>
</div>
<!-- Section 3: Vendor Details -->
<div>
<h3 class="font-label-sm text-on-surface-variant uppercase tracking-wider mb-stack-md">Who is making your food</h3>
<div class="bg-surface-container-lowest rounded-xl p-gutter shadow-sm flex items-center gap-gutter transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
<img class="w-14 h-14 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLv1qIa55KTAX9swnBhyDxd0VcCgRwCE9uU_dIJBPvsF18a5svCXCzOOVVnAGt64xgmqpVT1FVX5bJiWiL4dNBKsexeLadzk6lIwi7ifQAAoxO6Mij6bVZvm25UPXwBnqI3EXtIVKYrWsgcTDQlw6xpnskVJhx_1TmDHN19sa7UY8Kp9s3kPaHnQW8CyOM1-FosF2BVc7kvUVC0DbasYc2WqoclZLDfOG1SD0__onjN6oNqnlE6XVh8yX-E">
<div class="flex-1 min-w-0">
<h4 class="font-label-md text-on-surface font-semibold truncate">Anjali's Kitchen</h4>
<div class="flex items-center gap-3 mt-1 text-label-sm text-on-surface-variant">
<span class="flex items-center text-on-surface"><span class="material-symbols-outlined text-[14px] text-primary mr-1" style="font-variation-settings: 'FILL' 1;">star</span> 4.8</span>
<span class="w-1 h-1 rounded-full bg-outline-variant"></span>
<span>36 regulars</span>
</div>
</div>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">chevron_right</span>
</div>
<p class="font-label-md text-on-surface-variant mt-stack-sm text-center">Your order is being prepared by Anjali.</p>
</div>
<!-- Section 4: Instructions -->
<div class="bg-primary/5 rounded-xl p-gutter relative overflow-hidden">
<div class="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
<h3 class="font-label-sm text-primary uppercase tracking-wider mb-stack-md flex items-center gap-2">
<span class="material-symbols-outlined text-[16px]">info</span>
                            When you arrive
                        </h3>
<p class="font-body-md text-on-surface mb-stack-md">Show your order number at the pickup location.</p>
<div class="bg-surface-container-lowest py-stack-sm px-gutter rounded-lg inline-flex items-center gap-base shadow-sm">
<span class="font-label-sm text-on-surface-variant">Order</span>
<span class="font-title-md text-on-surface tracking-widest font-mono">#FM1024</span>
</div>
</div>
</div>
</div>
<!-- Actions fixed bottom -->
<div class="absolute bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-md p-container-margin shadow-[0_-8px_24px_rgba(0,0,0,0.02)]">
<div class="flex flex-col sm:flex-row gap-gutter">
<button class="flex-1 bg-surface-container-lowest text-on-surface font-label-md py-stack-md px-gutter rounded-lg shadow-sm hover:bg-surface-container transition-all active:scale-[0.98] flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">chat</span>
                        Contact Vendor
                    </button>
<button class="flex-1 bg-primary text-on-primary font-label-md py-stack-md px-gutter rounded-lg shadow-md hover:bg-surface-tint transition-all active:scale-[0.98] flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">directions</span>
                        Get Directions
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
.custom-scrollbar::-webkit-scrollbar {
        width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
        background-color: var(--color-surface-variant);
        border-radius: 10px;
    }
    .custom-scrollbar:hover::-webkit-scrollbar-thumb {
        background-color: var(--color-outline-variant);
    }

.custom-scrollbar::-webkit-scrollbar {
        width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
        background-color: var(--color-surface-variant);
        border-radius: 10px;
    }
    .custom-scrollbar:hover::-webkit-scrollbar-thumb {
        background-color: var(--color-outline-variant);
    }
</style>
