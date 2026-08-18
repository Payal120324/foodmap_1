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
    <header class="fixed top-0 inset-x-0 z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe"><div class="h-16 px-container-margin flex items-center justify-between"><div class="flex items-center gap-stack-md"><button class="w-11 h-11 -ml-2 flex items-center justify-center text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors" onclick="history.back()"><span class="material-symbols-outlined">arrow_back</span></button><h1 class="font-title-md text-title-md text-on-surface truncate">Youe Profile</h1></div><div class="flex items-center gap-stack-sm"><button class="w-11 h-11 flex items-center justify-center text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors"><span class="material-symbols-outlined">share</span></button></div></div></header><main class="flex flex-col relative w-full pt-16 bg-surface min-h-screen"><div class="flex flex-col w-full relative">
<div class="absolute top-0 inset-x-0 h-[40vh] bg-surface-container-low overflow-hidden -z-10">
<div class="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none">
<svg class="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
<defs>
<radialGradient cx="50%" cy="50%" id="grad-blob" r="50%">
<stop offset="0%" stop-color="#f26b50" stop-opacity="0.1"></stop>
<stop offset="100%" stop-color="#f26b50" stop-opacity="0"></stop>
</radialGradient>
</defs>
<ellipse cx="20%" cy="30%" fill="url(#grad-blob)" rx="40" ry="30" style="animation: float1 20s infinite ease-in-out"></ellipse>
<ellipse cx="80%" cy="60%" fill="url(#grad-blob)" rx="30" ry="40" style="animation: float2 25s infinite ease-in-out"></ellipse>
</svg>
</div>
</div>

<div class="max-w-[1280px] w-full mx-auto px-container-margin pt-stack-lg pb-section-gap flex flex-col gap-section-gap mt-16 md:mt-24 relative z-10">
<section class="flex flex-col md:flex-row items-center md:items-end gap-stack-lg w-full relative">
<div class="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden shadow-xl ring-4 ring-surface flex-shrink-0 relative group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
<img alt="Nikhil Profile Photo" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-X2N_MBx3jeZoXjVwqr2YHzWOXb-McFnW5_Tul40mZAa9NuirSD7OKBkkDU56xzennrxI3Xgv-sO-QsSTQzj2Bgea6r41SOJqbrH8gWm8zMup3uMuMaG28Z-fGLLlliOALyrH-YnA9TWnRinucPUDxqCgeWLoi3BEPWE8u7Fh4xXAmbxwgcOfwpER6x1vM3SR1jywAKX3fBJaC48BfJ_cwOyEuMuIbtahE2gMi3BEM_m8HL3TAKHU">
<div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
<span class="material-symbols-outlined text-white text-3xl">photo_camera</span>
</div>
</div>
<div class="flex flex-col items-center md:items-start text-center md:text-left flex-grow gap-stack-sm w-full md:w-auto">
<div class="flex items-center gap-stack-sm text-primary font-label-sm uppercase tracking-widest">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            FoodMap Resident
        </div>
<h2 class="font-display-lg text-display-lg text-on-surface">Nikhil</h2>
<div class="flex flex-col md:flex-row items-center md:items-center gap-x-gutter gap-y-stack-sm text-secondary font-body-md mt-stack-sm">
<span class="flex items-center gap-2">
<span class="material-symbols-outlined text-lg opacity-70">call</span>
                +91 98XXX X3210
            </span>
<span class="hidden md:block w-1 h-1 rounded-full bg-tertiary-fixed-dim"></span>
<span class="flex items-center gap-2">
<span class="material-symbols-outlined text-lg opacity-70">location_on</span>
                Bhandup West
            </span>
</div>
</div>
<div class="flex-shrink-0 mt-stack-md md:mt-0 md:self-end md:pb-stack-md w-full md:w-auto">
<button class="w-full md:w-auto group flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface text-primary border border-outline-variant font-label-md transition-all duration-200 hover:bg-surface-container hover:border-primary active:scale-95 shadow-sm">
<span class="material-symbols-outlined text-[20px] transition-transform group-hover:rotate-12">edit</span>
              Edit Profile
          </button>
</div>
</section>
<section class="grid grid-cols-2 md:grid-cols-4 gap-gutter w-full">
<div class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-start justify-between mb-stack-md">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">shopping_bag</span>
</div>
<span class="text-xs font-semibold text-primary bg-primary-container/20 px-2 py-1 rounded-full animate-pulse">Live</span>
</div>
<div>
<p class="font-label-sm text-secondary uppercase tracking-wider mb-1">Active Orders</p>
<p class="font-headline-lg text-headline-lg text-on-surface">1</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-start justify-between mb-stack-md">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined text-[20px]">task_alt</span>
</div>
</div>
<div>
<p class="font-label-sm text-secondary uppercase tracking-wider mb-1">Completed</p>
<p class="font-headline-lg text-headline-lg text-on-surface">12</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="absolute -right-6 -top-6 w-24 h-24 bg-surface-container-high rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
<div class="flex items-start justify-between mb-stack-md relative z-10">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined text-[20px]">storefront</span>
</div>
</div>
<div class="relative z-10">
<p class="font-label-sm text-secondary uppercase tracking-wider mb-1">Places Visited</p>
<p class="font-headline-lg text-headline-lg text-on-surface">8</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-stack-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-start justify-between mb-stack-md">
<div class="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px] fill-current">star</span>
</div>
</div>
<div>
<p class="font-label-sm text-secondary uppercase tracking-wider mb-1">Vouches Given</p>
<p class="font-headline-lg text-headline-lg text-on-surface">5</p>
</div>
</div>
</section>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-section-gap lg:gap-gutter">
<div class="lg:col-span-8 flex flex-col gap-stack-lg">
<div class="flex items-center justify-between">
<h3 class="font-title-md text-title-md text-on-surface flex items-center gap-2">
<span class="material-symbols-outlined text-primary">receipt_long</span>
                    Recent Orders
                </h3>
<button class="text-primary font-label-md hover:underline flex items-center gap-1">
                    View All <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
<div class="flex flex-col gap-stack-md">
<div class="bg-surface-container-lowest rounded-xl p-stack-md shadow-sm flex flex-col sm:flex-row gap-gutter group hover:shadow-md transition-all">
<div class="w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 relative">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A comforting plate of Rajma Chawal, North Indian red kidney bean curry served over steaming white basmati rice, garnished with fresh cilantro and a side of sliced onions. Shot in warm, natural daylight from slightly above, emphasizing the rich, thick gravy and fluffy rice. Placed on a rustic wooden table, suggesting a home-style neighborhood kitchen. Modern, clean aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFxe90Kl4L7XRW0B5XR2gQOKwcXlIq8ZAH2ShRmVazYN7r7YZIP3zCsqD8j-Afb0ELgJ0SHB-dZAjdcq99szTPqdiaNazwQ9go7gYCiRGAKTAwvPAb5h6B3tqIe_Dy_ZidHDa7tzodhdfAGVK4nENrJLR_TRGZVamchaL2d2dh64NrNLaBVYlP8x56jypCWKEUKtfMq3Gf27GQUGJvDnLEJuM-IxKanEO9IW7OJ-_CpkjLA-oUVot-">
<div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
<span class="absolute bottom-2 left-2 text-white font-label-sm bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">₹160</span>
</div>
<div class="flex flex-col flex-grow justify-between py-1 min-w-0">
<div>
<div class="flex items-start justify-between gap-2 mb-1">
<h4 class="font-title-md text-title-md text-on-surface truncate">Rajma Chawal</h4>
<span class="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                    Preparing
                                </span>
</div>
<p class="text-secondary font-body-md truncate">Anjali's Kitchen</p>
</div>
<div class="flex items-center justify-between mt-stack-md sm:mt-0 pt-stack-md sm:pt-0">
<span class="text-tertiary font-label-md flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">schedule</span>
                                Today, 1:15 PM
                            </span>
<button class="px-4 py-2 bg-primary text-on-primary font-label-md rounded-lg shadow-sm hover:bg-primary-container active:scale-95 transition-all">
                                View Order
                            </button>
</div>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-stack-md shadow-sm flex flex-col sm:flex-row gap-gutter group hover:shadow-md transition-all opacity-80 hover:opacity-100">
<div class="w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 relative bg-surface-variant">
<div class="absolute inset-0 flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined text-4xl opacity-50">ramen_dining</span>
</div>
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-10 mix-blend-overlay" data-alt="A close-up shot of steaming hot spicy garlic noodles in a simple white bowl, generously coated in a dark, glossy chili garlic sauce, topped with chopped scallions and sesame seeds. The lighting is slightly moody, highlighting the texture of the noodles. The background is softly blurred, implying a casual street food stall setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuGjsV7VC-E2pCt3zu3w_yMxfQHQnZoJpHo9YIB4DBrol0xLZAStLXaDooK9EjhGfzCKH2kWxK82DXwAPO1w8OYflAbZ_QpR2PovwIKB8bXp2rBn_k9Yhk0SbV5VY4qO5aHydvD7HkWkTyAS4lixnuYhumlmDmIAr9cHDP8uXtfu5yOTGwhQt-BSF7hBT-Bcp6Z6VhKilRUkHqDfiXDECLWaqNhkuRyzlAl6HMkI59GprljEths7UO">
</div>
<div class="flex flex-col flex-grow justify-between py-1 min-w-0">
<div>
<div class="flex items-start justify-between gap-2 mb-1">
<h4 class="font-title-md text-title-md text-on-surface truncate">Spicy Garlic Noodles</h4>
<span class="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-secondary font-label-sm">
                                    Completed
                                </span>
</div>
<p class="text-secondary font-body-md truncate">Corner Stall</p>
<span class="inline-block mt-1 text-on-surface font-label-md">₹120</span>
</div>
<div class="flex items-center justify-between mt-stack-md sm:mt-0 pt-stack-md sm:pt-0">
<span class="text-tertiary font-label-md flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">calendar_today</span>
                                Oct 24, 6:30 PM
                            </span>
<button class="px-4 py-2 bg-surface-container-highest text-on-surface-variant font-label-md rounded-lg hover:bg-surface-variant active:scale-95 transition-all">
                                Reorder
                            </button>
</div>
</div>
</div>
</div>
</div>
<div class="lg:col-span-4 flex flex-col gap-stack-lg">
<div class="bg-surface-container-low rounded-xl p-stack-lg flex flex-col gap-stack-md relative overflow-hidden">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
<h3 class="font-title-md text-title-md text-on-surface flex items-center gap-2 relative z-10">
<span class="material-symbols-outlined text-primary fill-current">star</span>
                    My Vouches
                </h3>
<div class="flex flex-col gap-stack-sm relative z-10">
<div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer group">
<div class="w-12 h-12 rounded-full bg-surface-container overflow-hidden flex-shrink-0 border-2 border-transparent group-hover:border-primary transition-colors">
<img class="w-full h-full object-cover" data-alt="A small, cozy storefront of 'Anjali's Kitchen' viewed from the street. A hand-painted sign hangs above a clean, modest counter. Warm light spills out onto the pavement at dusk. The focus is on the welcoming atmosphere of a local, trusted neighborhood food spot." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrQb11HyVP61Rx7R39YD-5bBjgtJdM0oZ3E00pDPubtul_7mVj1Wi11phQ2tM6BudBgk50r9lJIIo4z8nmswVYTqq0Zq7Z8lsXdbV-eTlXeQBp2d4VHRsEThlDrM7KsPLUgk2MkdXmf_Eg7CUCf1p3WwXYfU6t0wPtkFpTdh-O_mfl_HA4LGlS1BelDtHcerjF1nR4gn7PnGlw9om7DkpMk_gKaUle6kzUWoXCGWXnJGpsv00qZsRa">
</div>
<div class="flex-grow min-w-0">
<p class="font-label-md text-on-surface truncate">Anjali's Kitchen</p>
<p class="font-label-sm text-secondary truncate">North Indian • Homestyle</p>
</div>
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">chevron_right</span>
</div>
<div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer group">
<div class="w-12 h-12 rounded-full bg-surface-container overflow-hidden flex-shrink-0 flex items-center justify-center text-tertiary bg-gradient-to-br from-surface-container to-surface-variant">
<span class="material-symbols-outlined">bakery_dining</span>
</div>
<div class="flex-grow min-w-0">
<p class="font-label-md text-on-surface truncate">Bhandup Bakers</p>
<p class="font-label-sm text-secondary truncate">Breads • Snacks</p>
</div>
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">chevron_right</span>
</div>
</div>
</div>
<div class="flex flex-col gap-stack-md mt-4">
<h3 class="font-title-md text-title-md text-on-surface flex items-center gap-2 px-1">
<span class="material-symbols-outlined text-secondary">tune</span>
                    Preferences
                </h3>
<div class="bg-surface-container-lowest rounded-xl shadow-sm divide-y divide-surface-container">
<div class="flex items-center justify-between p-4 group cursor-pointer hover:bg-surface-container-low transition-colors rounded-t-xl">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">my_location</span>
<div>
<p class="font-label-md text-on-surface">Current Location</p>
<p class="font-label-sm text-secondary">Bhandup West</p>
</div>
</div>
<span class="material-symbols-outlined text-tertiary text-sm">edit</span>
</div>
<div class="flex items-center justify-between p-4 group cursor-pointer hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">radar</span>
<div>
<p class="font-label-md text-on-surface">Discovery Radius</p>
<p class="font-label-sm text-secondary">1 km</p>
</div>
</div>
<span class="material-symbols-outlined text-tertiary text-sm">chevron_right</span>
</div>
<div class="flex items-center justify-between p-4 group cursor-pointer hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">notifications</span>
<p class="font-label-md text-on-surface">Notifications</p>
</div>
<div class="w-10 h-6 bg-primary rounded-full relative cursor-pointer shadow-inner">
<div class="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
</div>
</div>
<div class="flex items-center justify-between p-4 group cursor-pointer hover:bg-surface-container-low transition-colors rounded-b-xl">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary group-hover:text-primary transition-colors">takeout_dining</span>
<div>
<p class="font-label-md text-on-surface">Default Mode</p>
<p class="font-label-sm text-secondary">Pickup</p>
</div>
</div>
<span class="material-symbols-outlined text-tertiary text-sm">expand_more</span>
</div>
</div>
</div>
</div>
</div>
<div class="mt-section-gap flex justify-center pb-stack-lg">
<button class="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container text-on-surface-variant font-label-md hover:bg-surface-variant hover:text-error transition-all group">
<span class="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">logout</span>
            Log Out
        </button>
</div>
</div>
</div></main>
  </div>
</template>

<style >
@keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(5%, 10%) scale(1.1); }
          66% { transform: translate(-5%, 5%) scale(0.9); }
      }
      @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-10%, -5%) scale(0.95); }
          66% { transform: translate(5%, -10%) scale(1.05); }
      }

@keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(5%, 10%) scale(1.1); }
          66% { transform: translate(-5%, 5%) scale(0.9); }
      }
      @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-10%, -5%) scale(0.95); }
          66% { transform: translate(5%, -10%) scale(1.05); }
      }
</style>
