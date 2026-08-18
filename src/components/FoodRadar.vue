<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const emit = defineEmits(['navigate', 'action'])

// Component State & Methods
const activeTab = ref('all')
const selectedDistance = ref('500m')

function openFoodDetails() {
  router.push('/food-details')
}
function handleAction(actionName, payload) {
  emit('action', { action: actionName, payload })
}


function navigateTo(route) {
  emit('navigate', route)
}
</script>

<template>
<div class="component-root w-full min-h-screen bg-background text-on-surface">
    <aside class="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col border-r border-outline-variant/30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"><div class="p-stack-lg flex items-center gap-base"><div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-primary">map</span></div><span class="font-headline-lg text-title-md tracking-tight text-primary">FoodMap</span></div><nav class="flex-1 px-base space-y-stack-sm" data-active-classes="bg-primary-container text-on-primary-container font-bold"><a aria-current="page" class="flex items-center px-gutter py-stack-md rounded-lg transition-all bg-primary-container text-on-primary-container font-bold" data-path="home" href="#"><span class="material-symbols-outlined mr-gutter">home</span><span class="font-label-md">Home</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="explore" href="#"><span class="material-symbols-outlined mr-gutter">explore</span><span class="font-label-md">Explore</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="orders" href="#"><span class="material-symbols-outlined mr-gutter">receipt_long</span><span class="font-label-md">Orders</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="notifications" href="#"><span class="material-symbols-outlined mr-gutter">notifications</span><span class="font-label-md">Notifications</span></a><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="profile" href="#"><span class="material-symbols-outlined mr-gutter">person</span><span class="font-label-md">Profile</span></a></nav><div class="px-base py-stack-lg border-t border-outline-variant/20 space-y-stack-sm"><a class="flex items-center px-gutter py-stack-md rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" data-path="settings" href="#"><span class="material-symbols-outlined mr-gutter">settings</span><span class="font-label-md">Help &amp; Settings</span></a><div class="flex items-center gap-gutter px-gutter py-stack-md mt-stack-md rounded-xl bg-surface-container"><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div><div class="flex flex-col"><span class="font-label-md text-on-surface leading-none">John Doe</span><span class="text-[10px] text-on-surface-variant uppercase tracking-wider">Resident</span></div></div></div></aside><div class="pl-72"><header class="fixed top-0 left-72 right-0 h-20 bg-surface/80 backdrop-blur-xl z-40 flex items-center px-container-margin justify-between"><div class="flex-1 max-w-xl mx-auto"><div class="flex items-center bg-surface-container-high/50 rounded-full px-gutter py-base border border-outline-variant/30 hover:border-primary/40 transition-colors cursor-pointer"><span class="material-symbols-outlined text-primary mr-base">location_on</span><span class="text-body-md text-on-surface font-medium">Bhandup West</span><span class="material-symbols-outlined text-on-surface-variant ml-auto">search</span></div></div><div class="flex items-center gap-gutter"><button class="p-base hover:bg-surface-container rounded-full text-on-surface-variant relative"><span class="material-symbols-outlined">notifications</span><span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span></button><div class="h-8 w-[1px] bg-outline-variant/50 mx-base"></div><div class="flex items-center gap-base bg-secondary-container/50 px-gutter py-base rounded-full cursor-pointer hover:bg-secondary-container transition-all"><span class="material-symbols-outlined text-on-secondary-container text-[20px]">supervised_user_circle</span><span class="font-label-md text-on-secondary-container">Resident Mode</span><span class="material-symbols-outlined text-on-secondary-container">expand_more</span></div></div></header><main class="relative pt-20 min-h-screen bg-background"><div class="flex flex-col w-full">
<!-- Header Area inside Main (Under Global Header) -->
<div class="px-container-margin py-stack-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-stack-lg z-10 relative bg-background">
<div>
<div class="flex items-center gap-base mb-stack-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="text-label-sm font-label-sm text-primary tracking-widest uppercase">Live Food Radar</span>
</div>
<h1 class="text-display-lg font-display-lg text-on-surface">Food around you.</h1>
</div>
<div class="flex flex-wrap gap-base">
<button class="px-gutter py-base rounded-full bg-primary text-on-primary font-label-md hover:bg-surface-tint transition-all shadow-sm flex items-center gap-base">
<span class="material-symbols-outlined text-[18px]">tune</span>
                Filters
            </button>
<div class="flex bg-surface-container rounded-full p-1 shadow-sm">
<button class="px-gutter py-base rounded-full bg-surface text-on-surface font-label-md shadow-sm">All</button>
<button class="px-gutter py-base rounded-full text-on-surface-variant font-label-md hover:bg-surface-container-high transition-colors">Meals</button>
<button class="px-gutter py-base rounded-full text-on-surface-variant font-label-md hover:bg-surface-container-high transition-colors">Snacks</button>
</div>
</div>
</div>
<!-- Main Split View -->
<div class="flex flex-col lg:flex-row flex-1 h-[calc(100vh-200px)]">
<!-- LEFT: Food Feed (Scrollable) -->
<div class="w-full lg:w-[55%] xl:w-[50%] h-full overflow-y-auto px-container-margin pb-section-gap custom-scrollbar">
<!-- Distance Tabs -->
<div class="flex gap-stack-md mb-stack-lg overflow-x-auto pb-stack-sm hide-scrollbar sticky top-0 bg-background/90 backdrop-blur-md z-20 pt-stack-sm">
<button class="whitespace-nowrap px-gutter py-base rounded-full border border-primary text-primary font-label-sm uppercase tracking-wider bg-primary/5">Within 500m</button>
<button class="whitespace-nowrap px-gutter py-base rounded-full border border-outline-variant text-on-surface-variant font-label-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors">1 km</button>
<button class="whitespace-nowrap px-gutter py-base rounded-full border border-outline-variant text-on-surface-variant font-label-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors">3 km</button>
</div>
<!-- Feed Grid -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-stack-md xl:gap-stack-lg">
<!-- Card 1 -->
<div class="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"   @click="openFoodDetails">
<div class="relative w-full aspect-[4/3]">
<img class="w-full h-full object-cover" data-alt="A perfectly plated serving of home-style Rajma Chawal (kidney beans curry and rice) in a ceramic bowl. Rich, dark red gravy over fluffy white rice. Warm, appetizing lighting with a soft, natural background. Viewed from a slightly elevated angle. Modern, clean aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2JTW5FImDzDtuE_b4RgwLtdsalfoL6xqkc-DiNyFH_k05u_KIKR70a9lSyUkKSJr7wJYpq6tdMx3EMSKSP1XDjkSIQMzkZCmYhg1m2eJfPrH2kjIf3u_AP2iwfmdiyHr6P9-iGwDjzBqOT5NPsdysFrJlQBxKt4BM-fr3IcBqAJT_pm-GSzrgkkL3kefly2Zn0MUDB3EnHRDb0PY9SgShgvhoSMXqyG-MamO7TV7GDe5hkk4lWEWB">
<div class="absolute top-stack-md left-stack-md bg-surface/90 backdrop-blur-sm px-base py-[2px] rounded-full flex items-center gap-1 shadow-sm">
<span class="w-[6px] h-[6px] rounded-full bg-[#10B981]"></span>
<span class="text-[10px] font-label-sm text-on-surface uppercase tracking-wider">Posted 12m ago</span>
</div>
<div class="absolute bottom-stack-md right-stack-md bg-surface-container-lowest/90 backdrop-blur-md px-gutter py-base rounded-lg shadow-sm flex flex-col items-end">
<span class="text-body-lg font-title-md text-on-surface leading-none">₹120</span>
</div>
</div>
<div class="p-stack-md flex flex-col gap-stack-sm flex-1">
<div class="flex justify-between items-start">
<h3 class="text-title-md font-title-md text-on-surface line-clamp-1">Authentic Rajma Chawal</h3>
</div>
<div class="flex items-center gap-base text-on-surface-variant text-label-md font-label-md">
<div class="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
<span class="material-symbols-outlined text-[12px]">person</span>
</div>
<span class="truncate">Anjali's Kitchen</span>
</div>
<div class="mt-auto pt-stack-sm flex flex-wrap gap-base">
<span class="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">local_fire_department</span>
                                Ready Now
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-[#F59E0B]/10 text-[#B45309] rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">inventory_2</span>
                                6 Portions
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-on-surface-variant rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">directions_walk</span>
                                420m away
                            </span>
</div>
</div>
</div>
<!-- Card 2 -->
<div class="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"   @click="openFoodDetails">
<div class="relative w-full aspect-[4/3]">
<img class="w-full h-full object-cover" data-alt="A plate of fresh, steaming Poha garnished with fresh coriander, peanuts, and sev. Vibrant yellow turmeric color. Served with a slice of lemon on the side. Bright, morning sunlight casting soft shadows. Tactile, inviting presentation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBSiY-_ke5bvoYMnuS878iN1z5logR-BeqxUJEHzR0SvQOeC4jt_dxQ4J_pm-B3vJu71wsNbC1BkSJrnUz9GhxDA6JFC9OGTB8KJqbwP1bi_Fi5Xax6tGsoCn7vR3Lmt3AzvxU6YFGadF91MwkZ3MNyzMDH5EsClXsaqqSEnHLEWK8G2DgTcsCngCiJg370lJ60FkztzVdwehIvvWXTLjbHeOTQDaSKgkahjEoOEda3AVRNy4QWAs0">
<div class="absolute top-stack-md left-stack-md bg-surface/90 backdrop-blur-sm px-base py-[2px] rounded-full flex items-center gap-1 shadow-sm">
<span class="w-[6px] h-[6px] rounded-full bg-[#10B981]"></span>
<span class="text-[10px] font-label-sm text-on-surface uppercase tracking-wider">Posted 28m ago</span>
</div>
<div class="absolute bottom-stack-md right-stack-md bg-surface-container-lowest/90 backdrop-blur-md px-gutter py-base rounded-lg shadow-sm flex flex-col items-end">
<span class="text-body-lg font-title-md text-on-surface leading-none">₹60</span>
</div>
</div>
<div class="p-stack-md flex flex-col gap-stack-sm flex-1">
<div class="flex justify-between items-start">
<h3 class="text-title-md font-title-md text-on-surface line-clamp-1">Indori Style Poha</h3>
</div>
<div class="flex items-center gap-base text-on-surface-variant text-label-md font-label-md">
<div class="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
<span class="material-symbols-outlined text-[12px]">person</span>
</div>
<span class="truncate">Sharma Breakfast</span>
</div>
<div class="mt-auto pt-stack-sm flex flex-wrap gap-base">
<span class="inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-on-surface-variant rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">schedule</span>
                                Ready in 10m
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-[#F59E0B]/10 text-[#B45309] rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">inventory_2</span>
                                12 Portions
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-on-surface-variant rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">directions_walk</span>
                                650m away
                            </span>
</div>
</div>
</div>
<!-- Card 3 -->
<div class="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"   @click="openFoodDetails">
<div class="relative w-full aspect-[4/3]">
<img class="w-full h-full object-cover" data-alt="Three crispy golden-brown samosas on a rustic wooden board, accompanied by vibrant green mint chutney and sweet brown tamarind chutney in small clay bowls. Steam rising slightly. Warm, cozy evening lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcd0282erD15zW96fZhn9jWGRsYVoM4zJrDGkFbMEq8Frn0GCTgVnk3oO6s7vtZpa2_vRjorpprFtDD4H6JksbVmFas7gPbn2Zs7J_wHAWeZfS2RfDoEDuNm155OwIWAck5Bdr6ztxIoFkbJvJnAjGnAaK3i1tbz8IZ77XE4jRegyUU5DCZjtiOEcUVMx1puRgXcJdvlipWmPUTvtMuZ2b0yTfAga3im8L_IgjmIzf8vxnugfBX-iX">
<div class="absolute top-stack-md left-stack-md bg-surface/90 backdrop-blur-sm px-base py-[2px] rounded-full flex items-center gap-1 shadow-sm">
<span class="w-[6px] h-[6px] rounded-full bg-[#10B981]"></span>
<span class="text-[10px] font-label-sm text-on-surface uppercase tracking-wider">Posted 5m ago</span>
</div>
<div class="absolute bottom-stack-md right-stack-md bg-surface-container-lowest/90 backdrop-blur-md px-gutter py-base rounded-lg shadow-sm flex flex-col items-end">
<span class="text-body-lg font-title-md text-on-surface leading-none">₹20 <span class="text-label-sm text-on-surface-variant font-normal">/pc</span></span>
</div>
</div>
<div class="p-stack-md flex flex-col gap-stack-sm flex-1">
<div class="flex justify-between items-start">
<h3 class="text-title-md font-title-md text-on-surface line-clamp-1">Hot Crispy Samosas</h3>
</div>
<div class="flex items-center gap-base text-on-surface-variant text-label-md font-label-md">
<div class="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
<span class="material-symbols-outlined text-[12px]">person</span>
</div>
<span class="truncate">Gupta Snacks</span>
</div>
<div class="mt-auto pt-stack-sm flex flex-wrap gap-base">
<span class="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">local_fire_department</span>
                                Ready Now
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-[#10B981]/10 text-[#047857] rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">inventory_2</span>
                                20+ Portions
                            </span>
<span class="inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-on-surface-variant rounded-md text-[11px] font-label-sm uppercase">
<span class="material-symbols-outlined text-[14px]">directions_walk</span>
                                200m away
                            </span>
</div>
</div>
</div>
</div>
<div class="mt-stack-lg flex justify-center">
<button class="px-gutter py-stack-md bg-surface-container text-on-surface font-label-md rounded-lg hover:bg-surface-container-high transition-colors shadow-sm">Load more nearby</button>
</div>
</div>
<!-- RIGHT: Interactive Map -->
<div class="hidden lg:block lg:w-[45%] xl:w-[50%] h-full relative rounded-tl-3xl overflow-hidden shadow-[-8px_0_32px_rgba(0,0,0,0.05)] bg-surface-container">
<!-- Map Background Placeholder -->
<div class="absolute inset-0 w-full h-full bg-cover bg-center" data-location="Bhandup West, Mumbai" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmgYv87M6ZS82y69BJ8oD6zbVR1vQIIfN3GZP9eA_X_BJjPdvMx3CUodqBSO0EJ2GMh8mDMYVXh5R-CmHmLdpsHdeWJvcisZ7niwMrbo-cgEHEQtiNqmbgRmqouaOToUe_0hYTrtUGRoBXJWOdi4PJKLTiHUhZnLzDHCRIWCRY8j7p370GZaXuwmYtAWnjTGzY88nlpaIgKbOpMmStX8UjVA2XDBnc0I4rCXsW4ALVWFgUCpbs6niN')"></div>
<!-- Map Overlay Effects to ensure UI contrast -->
<div class="absolute inset-0 bg-gradient-to-b from-surface/20 to-transparent pointer-events-none"></div>
<!-- Custom Map UI Layer -->
<div class="absolute inset-0 pointer-events-none">
<!-- Center: User Location Radar -->
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
<!-- 1km Radius Circle -->
<div class="absolute w-[400px] h-[400px] rounded-full border border-primary/20 bg-primary/5"></div>
<!-- Radar Sweep (CSS Animation) -->
<div class="absolute w-[400px] h-[400px] rounded-full border border-primary/30 origin-center animate-[spin_8s_linear_infinite]" style="background: conic-gradient(from 0deg, transparent 70%, rgba(169, 54, 32, 0.1) 100%); clip-path: polygon(50% 50%, 100% 0, 100% 100%);"></div>
<!-- User Dot -->
<div class="relative w-6 h-6 bg-primary rounded-full border-4 border-surface shadow-md z-10 flex items-center justify-center">
<div class="absolute w-full h-full rounded-full bg-primary animate-ping opacity-50"></div>
</div>
<div class="absolute mt-10 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm text-[10px] font-label-sm text-on-surface font-bold">You</div>
</div>
<!-- Custom Marker 1 (Price Tag) -->
<div class="absolute top-[35%] left-[60%] pointer-events-auto cursor-pointer group">
<div class="bg-surface-container-lowest text-on-surface font-title-md px-3 py-1.5 rounded-full shadow-md border border-outline-variant group-hover:border-primary group-hover:scale-110 transition-all z-10 relative">
                        ₹120
                    </div>
<div class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-[8px] border-l-transparent border-r-transparent border-t-surface-container-lowest group-hover:border-t-primary transition-colors"></div>
<!-- Popover preview -->
<div class="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-surface-container-lowest rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none overflow-hidden scale-95 group-hover:scale-100 origin-bottom">
<img class="w-full h-24 object-cover" data-alt="Small thumbnail of Rajma Chawal" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGsWmB_DeLixI5KOSHFSeUCmWJJdtEIKTJl6Ym2y17JAN3UZ19cOvEk6cC-gW5Tnv0IavCYLjcj2CliiQcfxCqHuBm5KiBz93Y2V9PfkKTIVX5F7_GEiOEHHfRmwO8TDjpU8nHoygTbIbf-cf0oJeJkx7GKxs3-WZyyGVPsn8BnsBQRVmGakezxpiTPXrNre-gD8xe_w90u_EozT8Y5pL9kJ1FV3gOu9esWvOp3XcSWn5OxRjEwKBw">
<div class="p-2">
<div class="text-label-md font-label-md text-on-surface truncate">Authentic Rajma Chawal</div>
<div class="text-[10px] text-on-surface-variant">Anjali's Kitchen • 420m</div>
</div>
</div>
</div>
<!-- Custom Marker 2 (Image Marker) -->
<div class="absolute top-[65%] left-[30%] pointer-events-auto cursor-pointer group">
<div class="w-12 h-12 rounded-full border-2 border-surface-container-lowest shadow-md overflow-hidden group-hover:border-primary group-hover:scale-110 transition-all z-10 relative bg-surface">
<img class="w-full h-full object-cover" data-alt="Small thumbnail of Poha" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADC4ZU0dEu4bAGrzCFpgzg76jcn0FW61INyarlZwzOFYtuJU6l7m5fLX44hlTDzU27gxLQbg4wK8TEPPMbtGV4InuRyEpZhFJPCnF1wUzT8Eui7bYcUuG1eIJnbWyyR2BFQYGPXa73sUMma5pj7Dh0CtEUg9zJ28dC8S7c3GnVZD2keUw8pQIy_tIPf7P9mptC7aJxdm05LnnlCTwVWENUniATmbIwn6PXn4fdIFuqHOg0zFE-Ep18">
</div>
<div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-surface-container-lowest rotate-45 group-hover:bg-primary transition-colors"></div>
<div class="absolute top-0 right-0 -mt-1 -mr-1 bg-surface text-on-surface text-[10px] font-bold px-1 rounded shadow">₹60</div>
</div>
<!-- Custom Marker 3 (Simple Pin) -->
<div class="absolute top-[45%] left-[20%] pointer-events-auto cursor-pointer group">
<div class="w-8 h-8 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center group-hover:scale-110 transition-transform z-10 relative">
<span class="material-symbols-outlined text-[16px]">restaurant</span>
</div>
<div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45"></div>
<div class="absolute mt-2 left-1/2 -translate-x-1/2 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-0.5 rounded shadow-sm text-[10px] font-label-sm text-on-surface opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">₹20 Samosas</div>
</div>
</div>
<!-- Floating Map Controls -->
<div class="absolute right-stack-md bottom-section-gap flex flex-col gap-base pointer-events-auto">
<button class="w-10 h-10 bg-surface-container-lowest text-on-surface rounded-full shadow-md flex items-center justify-center hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined">my_location</span>
</button>
<button class="w-10 h-10 bg-surface-container-lowest text-on-surface rounded-full shadow-md flex items-center justify-center hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined">add</span>
</button>
<button class="w-10 h-10 bg-surface-container-lowest text-on-surface rounded-full shadow-md flex items-center justify-center hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined">remove</span>
</button>
</div>
</div>
</div>

</div></main></div>
  </div>
</template>

<style >
/* Custom Scrollbar for feed */
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            display: block;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: var(--tw-colors-surface-variant);
            border-radius: 10px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
            background-color: var(--tw-colors-outline-variant);
        }
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }

/* Custom Scrollbar for feed */
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            display: block;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: var(--tw-colors-surface-variant);
            border-radius: 10px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
            background-color: var(--tw-colors-outline-variant);
        }
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
</style>
