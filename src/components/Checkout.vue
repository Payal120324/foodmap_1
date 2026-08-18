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
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/20"><div class="p-stack-lg flex items-center gap-base mb-stack-md"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold shadow-sm"><div class="space-y-stack-sm" id="nav-resident"><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold shadow-sm" data-path="home" href="#">Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="explore" href="#">Explore</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="orders" href="#">My Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="notifications" href="#">Notifications</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div><div class="space-y-stack-sm hidden" id="nav-vendor"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="dashboard" href="#">Vendor Home</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="listings" href="#">Listings</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="vendor-orders" href="#">Vendor Orders</a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all font-label-md" data-path="profile" href="#">Profile</a></div></nav><div class="px-base py-stack-lg border-t border-outline-variant/20"><div class="flex items-center gap-gutter px-gutter py-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Account Active</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/90 backdrop-blur-md z-40 flex items-center px-container-margin justify-between border-b border-outline-variant/10"><div class="flex-1 max-w-lg"><div class="flex items-center bg-surface-container-high/40 rounded-full px-gutter py-base border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base text-xl">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West, Mumbai</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><div class="flex bg-surface-container-high p-1 rounded-full border border-outline-variant/20"><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all bg-primary text-on-primary" id="toggle-resident">Resident Mode</button><button class="px-gutter py-1.5 rounded-full text-label-sm transition-all text-on-surface-variant" id="toggle-vendor">Vendor Mode</button></div><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full"></span></button></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full h-full p-container-margin lg:p-stack-lg max-w-[1440px] mx-auto gap-stack-lg relative">
<!-- Decorative background element -->
<div class="absolute -top-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
<div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 relative z-10 items-stretch">
<!-- Left Column: Item Summary -->
<div class="lg:col-span-6 flex flex-col h-full w-full relative">
<div class="w-full h-full flex flex-col bg-surface-container rounded-2xl overflow-hidden shadow-lg shadow-on-surface/5 relative group transition-all duration-300">
<div class="relative w-full flex-1 min-h-[360px] lg:min-h-[440px] bg-surface-variant overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center w-full h-full transform transition-transform duration-700 group-hover:scale-105" data-alt="A warm, highly stylized top-down macro shot of a steaming plate of Rajma Chawal (kidney bean curry and rice) on a rustic wooden table. The lighting is soft and golden, highlighting the rich deep red of the curry against the fluffy white rice. A small side of sliced raw red onions and a wedge of lime sits nearby. The overall aesthetic feels like a high-end food magazine, using the Deep Coral brand color subtly in the shadows and props." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDafFZxnWsDWN7qKTYJnlTescjOm7k0iERE7lKpfB2DOFewnAuGRBkf4ocUXtqvpZjmz4KSOsOwe0aehBprIbEbO5OsklrbQYgCBG9xttPncOkUpk0NfRBo3K1JNZ0JaKdRffcxRpp3PdQwd0wbScixFwGCqcCVtTQ1rdSuLc0IiwmCzy9S0x2m6XrpiQz_ZzicvlbR_1YKJQ3q_8f11-3P0U9xKJp0RriHs6Qe-O6D7xbA8SS-rGMs')"></div>
<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
<div class="absolute top-stack-md left-stack-md flex items-center gap-2">
<span class="bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-[12px] px-3 py-1 rounded-full font-semibold shadow-sm flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-[#16a34a]"></span>
Home Kitchen
</span>
</div>
<div class="absolute bottom-stack-md left-stack-md right-stack-md flex justify-between items-end">
<div class="flex gap-stack-sm">
<div class="bg-primary/90 backdrop-blur-sm text-on-primary font-label-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
<span class="material-symbols-outlined text-[14px]">star</span>
4.9 (120+)
</div>
<div class="bg-surface/90 backdrop-blur-sm text-on-surface font-label-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
<span class="material-symbols-outlined text-[14px] text-primary">local_fire_department</span>
Fresh &amp; Hot
</div>
</div>
</div>
</div>
<div class="p-container-margin flex flex-col gap-stack-md bg-surface-container flex-shrink-0">
<div class="flex justify-between items-start">
<div>
<h2 class="font-display-lg text-headline-lg text-on-surface">Rajma Chawal</h2>
<div class="flex items-center gap-2 text-on-surface-variant mt-1">
<div class="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
<span class="material-symbols-outlined text-[14px] text-on-secondary-container">restaurant</span>
</div>
<span class="font-label-md font-medium text-on-surface">Anjali's Kitchen</span>
<span class="text-tertiary mx-1">•</span>
<span class="font-label-sm flex items-center gap-1 text-on-surface-variant"><span class="material-symbols-outlined text-[14px]">location_on</span> 1.2 km away</span>
</div>
</div>
<div class="text-right">
<span class="font-headline-lg text-title-md text-primary font-bold">₹80</span>
<span class="block text-[11px] text-on-surface-variant">per portion</span>
</div>
</div>
<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
Classic North Indian comfort food. Slow-cooked kidney beans in a rich tomato-onion gravy, served over fragrant basmati rice. Homemade style.
</p>
<div class="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant/20">
<div class="flex items-center gap-2 text-[12px] font-label-sm text-on-surface-variant bg-surface-container-low p-2.5 rounded-lg">
<span class="material-symbols-outlined text-primary text-[16px]">verified</span>
<span>100% Home Cooked</span>
</div>
<div class="flex items-center gap-2 text-[12px] font-label-sm text-on-surface-variant bg-surface-container-low p-2.5 rounded-lg">
<span class="material-symbols-outlined text-[#16a34a] text-[16px]">eco</span>
<span>Eco-friendly Pack</span>
</div>
</div>
</div>
</div>
</div>
<!-- Right Column: Controls & Summary -->
<div class="lg:col-span-6 flex flex-col gap-stack-lg">
<!-- Setup Block -->
<div class="bg-surface rounded-2xl p-container-margin shadow-md shadow-on-surface/5 flex flex-col gap-stack-lg relative overflow-hidden">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
<h3 class="font-headline-lg text-title-md text-on-surface border-b border-outline-variant/20 pb-stack-md">Order Details</h3>
<!-- Quantity -->
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-body-lg text-body-lg text-on-surface">Quantity</span>
<div class="flex items-center gap-2 mt-1">
<span class="w-2 h-2 rounded-full bg-secondary"></span>
<span class="font-label-sm text-on-surface-variant">6 portions available</span>
</div>
</div>
<div class="flex items-center bg-surface-container-high rounded-full p-1 shadow-inner">
<button aria-label="Decrease quantity" class="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 transition-all" id="qty-minus">
<span class="material-symbols-outlined text-[20px]">remove</span>
</button>
<span class="w-12 text-center font-headline-lg text-title-md text-on-surface" id="qty-value">2</span>
<button aria-label="Increase quantity" class="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md hover:bg-primary/90 active:scale-95 transition-all" id="qty-plus">
<span class="material-symbols-outlined text-[20px]">add</span>
</button>
</div>
</div>
<!-- Fulfillment -->
<div class="flex flex-col gap-stack-md pt-stack-md border-t border-outline-variant/10">
<span class="font-label-md text-on-surface-variant uppercase tracking-wider">Fulfillment Method</span>
<div class="grid grid-cols-2 gap-gutter relative">
<!-- Active Indicator Background -->
<div class="absolute top-0 bottom-0 left-0 w-[calc(50%-8px)] bg-primary/10 rounded-xl transition-all duration-300 ease-in-out pointer-events-none border border-primary/30 z-0 translate-x-[calc(100%+16px)]" id="fulfillment-indicator"></div>
<label class="relative z-10 cursor-pointer group">
<input class="sr-only peer" name="fulfillment" type="radio" value="pickup">
<div class="p-stack-md rounded-xl border border-outline-variant/30 flex flex-col items-center gap-2 transition-all peer-checked:border-transparent group-hover:bg-surface-variant/30 bg-surface">
<span class="material-symbols-outlined text-[28px] text-tertiary transition-colors peer-checked:text-primary">storefront</span>
<span class="font-label-md text-on-surface transition-colors peer-checked:text-primary">Self Pickup</span>
<span class="font-label-sm text-on-surface-variant text-center opacity-70">Ready in 15m</span>
</div>
</label>
<label class="relative z-10 cursor-pointer group">
<input checked="" class="sr-only peer" name="fulfillment" type="radio" value="delivery">
<div class="p-stack-md rounded-xl border border-outline-variant/30 flex flex-col items-center gap-2 transition-all peer-checked:border-transparent group-hover:bg-surface-variant/30 bg-surface">
<span class="material-symbols-outlined text-[28px] text-tertiary transition-colors peer-checked:text-primary">directions_bike</span>
<span class="font-label-md text-on-surface transition-colors peer-checked:text-primary">Delivery</span>
<span class="font-label-sm text-on-surface-variant text-center opacity-70">Est. 30-40m</span>
</div>
</label>
</div>
<!-- Delivery Details Field -->
<div class="flex flex-col gap-stack-sm mt-stack-md overflow-hidden transition-all duration-300 max-h-40 opacity-100" id="delivery-details">
<label class="font-label-sm text-on-surface-variant" for="address">Delivery Address</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">location_on</span>
</div>
<input class="w-full bg-surface-container pl-10 pr-4 py-3 rounded-xl border border-outline-variant/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-md text-on-surface shadow-inner placeholder:text-outline-variant" id="address" type="text" value="402, Sunshine Apts, Bhandup West">
<button class="absolute inset-y-0 right-0 pr-3 flex items-center text-primary font-label-sm hover:underline">Edit</button>
</div>
</div>
</div>
</div>
<!-- Receipt Block -->
<div class="bg-surface-container rounded-2xl p-container-margin shadow-sm flex flex-col gap-stack-md relative z-10 overflow-hidden">
<!-- Decorative zig-zag top to mimic receipt -->
<div class="absolute top-0 left-0 right-0 h-2 flex justify-between px-2 -mt-1 z-20">
<svg height="8" preserveAspectRatio="none" width="100%">
<pattern height="8" id="zig" patternUnits="userSpaceOnUse" width="16">
<path class="fill-background" d="M0 0 L8 8 L16 0" fill="none" stroke="none"></path>
</pattern>
<rect fill="url(#zig)" height="8" width="100%"></rect>
</svg>
</div>
<div class="flex items-center gap-2 mb-stack-sm pt-4">
<span class="material-symbols-outlined text-tertiary">receipt_long</span>
<h3 class="font-headline-lg text-title-md text-on-surface">Payment Summary</h3>
</div>
<div class="flex flex-col gap-3 font-body-md text-body-md text-on-surface">
<div class="flex justify-between items-center group">
<span class="flex items-center gap-2">Rajma Chawal <span class="font-label-sm text-on-surface-variant bg-surface-variant px-2 py-0.5 rounded">x <span id="summary-qty">2</span></span></span>
<span class="font-label-md" id="summary-item-total">₹160</span>
</div>
<div class="flex justify-between items-center group text-on-surface-variant" id="summary-delivery">
<span class="flex items-center gap-2">Delivery Partner Fee <span class="material-symbols-outlined text-[16px] cursor-help" title="Goes directly to the rider">info</span></span>
<span>₹30</span>
</div>
<div class="flex justify-between items-center group text-on-surface-variant">
<span>Platform Fee</span>
<span>₹5</span>
</div>
</div>
<div class="h-px w-full bg-outline-variant/30 my-stack-sm border-dashed border-b"></div>
<div class="flex justify-between items-end">
<div class="flex flex-col">
<span class="font-headline-lg text-title-md text-on-surface">Total</span>
<span class="font-label-sm text-primary">Includes all taxes</span>
</div>
<span class="font-display-lg text-[32px] text-on-surface" id="summary-total">₹195</span>
</div>
</div>
<!-- Action Area -->
<div class="sticky bottom-0 lg:static bg-surface/90 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none p-4 lg:p-0 -mx-6 lg:mx-0 border-t border-outline-variant/10 lg:border-none z-30">
<button class="w-full bg-primary hover:bg-primary/90 text-on-primary py-4 rounded-xl font-headline-lg text-title-md shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 relative overflow-hidden group active:scale-[0.98]" id="pay-button">
<span class="relative z-10 flex items-center gap-2">
<span>Pay</span>
<span id="btn-total">₹195</span>
<span class="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</span>
<!-- Button shine effect -->
<div class="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:animate-[shine_1s_ease-in-out]"></div>
</button>
<div class="text-center mt-stack-sm font-label-sm text-tertiary flex items-center justify-center gap-1">
<span class="material-symbols-outlined text-[14px]">lock</span> Encrypted &amp; Secure
                </div>
</div>
</div>
</div>
</div>

</main></div>
  </div>
</template>

<style >
@keyframes shine {
    100% { left: 200%; }
}

@keyframes shine {
    100% { left: 200%; }
}
</style>
