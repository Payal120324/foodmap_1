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
</script>

<template>
<div class="component-root w-full h-screen flex flex-row bg-background text-on-surface overflow-hidden">
    <!-- Desktop Sidebar Navigation -->
<nav class="hidden md:flex w-[280px] bg-surface border-r border-surface-variant flex-col h-full flex-shrink-0 relative z-20">
<!-- App Logo -->
<div class="h-20 flex items-center px-container-margin border-b border-surface-variant">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">ramen_dining</span>
</div>
<span class="font-headline-lg-mobile text-[20px] text-on-surface tracking-tight">Neighborhood Pulse</span>
</div>
</div>
<!-- Navigation Links -->
<div class="flex-1 overflow-y-auto py-stack-lg px-gutter flex flex-col gap-2">
<a class="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]">home</span>
<span class="font-label-md text-[15px]">Home</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary-container/50 text-on-surface font-semibold transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 1;">storefront</span>
<span class="font-label-md text-[15px]">Local Vendors</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]">receipt_long</span>
<span class="font-label-md text-[15px]">Orders</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]">favorite</span>
<span class="font-label-md text-[15px]">Favorites</span>
</a>
<div class="mt-8 mb-2 px-4">
<span class="font-label-sm text-on-surface-variant/70 uppercase tracking-wider">Account</span>
</div>
<RouterLink   to="/vendor-profile" class="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]">person</span>
<span class="font-label-md text-[15px]">Profile</span>
</RouterLink>
<a class="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[24px]">settings</span>
<span class="font-label-md text-[15px]">Settings</span>
</a>
</div>
<!-- User Widget -->
<div class="p-gutter border-t border-surface-variant bg-surface mt-auto">
<button class="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-variant/50 transition-colors text-left">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-title-md flex-shrink-0">
                    S
                </div>
<div class="flex-1 min-w-0">
<p class="font-label-md text-[14px] text-on-surface truncate">Sneha Patil</p>
<p class="font-body-md text-[13px] text-on-surface-variant truncate">Bhandup West</p>
</div>
<span class="material-symbols-outlined text-on-surface-variant">unfold_more</span>
</button>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 flex flex-col h-full bg-background relative min-w-0 overflow-hidden">
<!-- Desktop Header -->
<header class="h-20 bg-surface/80 backdrop-blur-xl border-b border-surface-variant flex items-center justify-between px-container-margin sticky top-0 z-30 shrink-0">
<div class="flex items-center gap-4">
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface rounded-full transition-colors md:hidden">
<span class="material-symbols-outlined">menu</span>
</button>
<div class="flex items-center gap-2">
<a class="text-on-surface-variant hover:text-primary transition-colors flex items-center" href="#">
<span class="material-symbols-outlined text-[20px]">arrow_back</span>
</a>
<div class="h-4 w-px bg-surface-variant mx-2"></div>
<span class="font-body-md text-[14px] text-on-surface-variant flex items-center gap-1">
                        Local Vendors <span class="material-symbols-outlined text-[16px]">chevron_right</span>
</span>
<span class="font-label-md text-[14px] text-on-surface">Anjali's Kitchen</span>
</div>
</div>
<div class="flex items-center gap-3">
<div class="relative hidden sm:block">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-[20px]">search</span>
<input class="w-64 pl-10 pr-4 py-2 bg-surface-container-low border border-surface-variant rounded-full font-body-md text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface placeholder:text-on-surface-variant/60" placeholder="Search menu..." type="text"/>
</div>
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="absolute top-1 right-1 w-4 h-4 bg-primary text-on-primary rounded-full font-label-sm text-[10px] flex items-center justify-center border-2 border-surface">2</span>
</button>
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
<span class="material-symbols-outlined">share</span>
</button>
</div>
</header>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto">
<div class="max-w-[1200px] mx-auto p-container-margin pb-32 md:pb-12">
<!-- Desktop 2-Column Layout Grid -->
<div class="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-8 items-start">
<!-- Left Column (Main Content) -->
<div class="flex flex-col gap-8">
<!-- Hero & Identity -->
<div class="rounded-2xl overflow-hidden bg-surface shadow-sm border border-surface-variant flex flex-col">
<!-- Hero Image -->
<div class="relative w-full h-[240px] md:h-[320px] bg-surface-variant">
<img alt="Anjali's Kitchen Cover" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLuDc9bH-IA06P2L6_W9Q5aP_zcaHr2Gr4AXjE7Y0mB862tCkeRCYN5TMn-2hXCZ8XGRJoFkIlXV2K-34snxDNuh5ovfaL3cXQcCk7mD8sxnEolrnZDzyli7ub0Xfw4Wl2GKdIrC-UmLrLN-6dDs-Tj-wfqKn9Z906nuXRDDesZSGnk9Cw3RykuAEVJ_T8Rnh-zxLeyb-7wsQ_29vRY14YlxDViP6YaQnUuxSzT4xjDVM0gsPpR1gIEyCjo"/>
<div class="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent"></div>
<!-- Identity Overlay -->
<div class="absolute bottom-0 inset-x-0 p-6 md:p-8 text-on-primary">
<div class="flex items-end gap-6">
<div class="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-surface overflow-hidden bg-surface-variant shadow-lg flex-shrink-0 hidden sm:block">
<img class="w-full h-full object-cover" data-alt="A portrait of a warm, smiling Indian woman in her late 40s wearing a simple neat apron." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa_bwPjHF4-UEAiI4g5QpEUhysOA60vRVbWAtpUJdovb-DsF0Nwr89fLNBADH3P9XPSxVmlA18etggDwZ5Cw5Bl3wTsXi_SGa7y6x4oAclP0w5US1AWf1oa9_pJAkUSAOZ-b4-vYBIyhdXhHWAFG-cVG_xToI84-GLHz928ndgHHMciMrrffmLzqG4yWZ-hZLSM_I4j1WLnUEHY6WB6zf8rx4sxjG0uMMcoRQdE-DkkemszKJt7D0p"/>
<div class="absolute bottom-2 right-2 w-5 h-5 bg-primary border-[3px] border-surface rounded-full"></div>
</div>
<div class="flex-1 pb-2">
<div class="flex items-center gap-3 mb-2 sm:hidden">
<div class="relative w-16 h-16 rounded-full border-2 border-surface overflow-hidden bg-surface-variant flex-shrink-0">
<img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa_bwPjHF4-UEAiI4g5QpEUhysOA60vRVbWAtpUJdovb-DsF0Nwr89fLNBADH3P9XPSxVmlA18etggDwZ5Cw5Bl3wTsXi_SGa7y6x4oAclP0w5US1AWf1oa9_pJAkUSAOZ-b4-vYBIyhdXhHWAFG-cVG_xToI84-GLHz928ndgHHMciMrrffmLzqG4yWZ-hZLSM_I4j1WLnUEHY6WB6zf8rx4sxjG0uMMcoRQdE-DkkemszKJt7D0p"/>
<div class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary border-2 border-surface rounded-full"></div>
</div>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-primary mb-2 shadow-sm">Anjali's Kitchen</h1>
<p class="font-label-md text-[16px] text-on-primary/90 flex items-center gap-1.5">
<span class="material-symbols-outlined text-[18px]">soup_kitchen</span>
                                                Home Kitchen • Homemade Food
                                            </p>
</div>
<div class="hidden md:flex gap-3 pb-2">
<button class="bg-surface/20 hover:bg-surface/30 backdrop-blur-md text-on-primary border border-on-primary/20 px-4 py-2 rounded-xl font-label-md text-[14px] transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">favorite_border</span>
                                                Save
                                            </button>
</div>
</div>
</div>
</div>
</div>
<!-- Available Now Section -->
<section class="flex flex-col gap-6">
<div class="flex items-center justify-between border-b border-surface-variant pb-4">
<h2 class="font-title-md text-title-md text-on-surface flex items-center gap-3">
<span class="relative flex h-3 w-3">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
</span>
                                    Available Now
                                </h2>
<!-- Desktop Filters -->
<div class="hidden md:flex gap-2">
<button class="bg-surface-variant/50 text-on-surface font-label-md px-4 py-1.5 rounded-full hover:bg-surface-variant transition-colors">Veg Only</button>
<button class="bg-primary/10 text-primary border border-primary/20 font-label-md px-4 py-1.5 rounded-full hover:bg-primary/20 transition-colors">Ready Now</button>
</div>
</div>
<!-- Food Items Grid (Desktop: 2 col) -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
<!-- Card 1: Rajma Chawal -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-variant shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-surface-variant/80 transition-all duration-300">
<div class="relative h-48 w-full bg-surface-variant overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A comforting, steaming bowl of homestyle Rajma Chawal." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5tj44PBk_pXA_-WXZGHdA-t1aeLtsjItWwoODao564te6kYMnEP0nty7ZmOM1uGDAyCKeo4ZYgD29FWPxya4vFyDPBKuIYhfbZ2r_4nqxWX2NWHuZSb-U__HojUGlV7Qry_kdbWUTrcyLsEX02meeaz_G9Og5CwwN55pjxKG7NpNoYWSjq69eI9DSj9SGrl1IVowEZ0jKsCnvaymZkSjT65zjQQSkEjmH1Cu6jClqXYIOkburuor5"/>
<div class="absolute top-3 left-3 bg-on-surface/90 backdrop-blur-md text-surface px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
<span class="font-label-sm text-[12px]">8 portions left</span>
</div>
<div class="absolute bottom-3 left-3 bg-surface/95 backdrop-blur-md text-on-surface px-3 py-1 rounded-full shadow-md border border-surface-variant/50">
<span class="font-label-md text-[14px] font-semibold">₹80</span>
</div>
</div>
<div class="p-5 flex flex-col gap-3 flex-1">
<div class="flex justify-between items-start gap-2">
<h3 class="font-title-md text-[18px] text-on-surface font-semibold line-clamp-1 group-hover:text-primary transition-colors">Rajma Chawal</h3>
<span class="font-label-sm text-[11px] text-on-surface-variant/80 whitespace-nowrap bg-surface-container px-2 py-1 rounded-md">6m ago</span>
</div>
<p class="font-body-md text-[14px] text-on-surface-variant line-clamp-2 leading-relaxed">Homestyle kidney beans cooked in aromatic spices, served with steaming jeera rice.</p>
<div class="mt-auto pt-4 flex items-center justify-between border-t border-surface-variant/50">
<div class="flex items-center gap-1.5 text-[#16a34a] bg-[#16a34a]/10 px-2.5 py-1 rounded-md">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
<span class="font-label-sm text-[12px]">Ready now</span>
</div>
<button class="bg-primary text-on-primary font-label-md text-[14px] px-5 py-2 rounded-xl active:scale-95 transition-all hover:bg-primary-container hover:shadow-md">
                                                Add to cart
                                            </button>
</div>
</div>
</div>
<!-- Card 2: Aloo Paratha -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-variant shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-surface-variant/80 transition-all duration-300">
<div class="relative h-48 w-full bg-surface-variant overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Two golden-brown, flaky Aloo Parathas." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbyyYgTtjtCjl60gFoHaMeUI-FfKtuzhNclBeITrYHimCF_VKTjmvya3TPLVQqkWjbaOCW_MVlvPDbvzLk1v9BsYoThqzIRpH3tTKLkGhn4tu-IWnYea6uRDuJvK7oC4rRUqC-s962aMFeYi2TfCTqQ-LcMgaVemAxZaClOhZfmEaFXmbrnKPMakR57M4_Ve_OKp8bPqJ6lgPq5j9lfYz6W2bys7reQn2yJUdbSEhrPw77oYb7sXRw"/>
<div class="absolute top-3 left-3 bg-surface/90 backdrop-blur-md text-on-surface px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-surface-variant/50">
<span class="font-label-sm text-[12px]">5 portions left</span>
</div>
<div class="absolute bottom-3 left-3 bg-surface/95 backdrop-blur-md text-on-surface px-3 py-1 rounded-full shadow-md border border-surface-variant/50">
<span class="font-label-md text-[14px] font-semibold">₹60</span>
</div>
</div>
<div class="p-5 flex flex-col gap-3 flex-1">
<div class="flex justify-between items-start gap-2">
<h3 class="font-title-md text-[18px] text-on-surface font-semibold line-clamp-1 group-hover:text-primary transition-colors">Aloo Paratha (2 pcs)</h3>
<span class="font-label-sm text-[11px] text-on-surface-variant/80 whitespace-nowrap bg-surface-container px-2 py-1 rounded-md">12m ago</span>
</div>
<p class="font-body-md text-[14px] text-on-surface-variant line-clamp-2 leading-relaxed">Stuffed whole wheat flatbreads with spiced mashed potatoes, served with butter &amp; pickle.</p>
<div class="mt-auto pt-4 flex items-center justify-between border-t border-surface-variant/50">
<div class="flex items-center gap-1.5 text-secondary bg-surface-variant/40 px-2.5 py-1 rounded-md">
<span class="material-symbols-outlined text-[16px]">schedule</span>
<span class="font-label-sm text-[12px]">Ready in 15m</span>
</div>
<button class="bg-primary text-on-primary font-label-md text-[14px] px-5 py-2 rounded-xl active:scale-95 transition-all hover:bg-primary-container hover:shadow-md">
                                                Add to cart
                                            </button>
</div>
</div>
</div>
</div>
</section>
</div>
<!-- Right Column (Sidebar Stats & Info) -->
<div class="flex flex-col gap-6 lg:sticky lg:top-6">
<!-- Location & Pickup Context -->
<div class="bg-surface rounded-2xl p-5 border border-surface-variant shadow-sm relative overflow-hidden group">
<div class="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBOLtG6giOshXM8RdoK5K-Tin__uI-DsdfAuSToFXSpizWC6lmfnilxbfbpxnQ0o6h6mTfZGzzC2BWwp8ucmyN734TxKJDJkRNZ9aAdMB8REWNLgdcuKt8csz8fweqR6HEqagy1DKaJ0bJLhF1oTlKUyeDl0s2T5sRZrvOp0XfW14KurIRKloCjh5ABhKbRT-lbhCkNoSXGwhg-opld6l30a0oPbbF-rDbwOkxdWVKB8vurSGIqoBkb'); background-size: cover; background-position: center;"></div>
<div class="flex items-start gap-4 relative z-10">
<div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">near_me</span>
</div>
<div class="flex-1">
<h3 class="font-label-md text-[15px] text-on-surface font-semibold mb-1">Pick up near Ruia College Gate</h3>
<p class="font-body-md text-[13px] text-on-surface-variant">Bhandup West, Mumbai</p>
<button class="mt-3 font-label-md text-[13px] text-primary flex items-center gap-1 hover:text-primary-container transition-colors">
                                        Get Directions <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</button>
</div>
</div>
</div>
<!-- Trust Stats Grid -->
<div class="grid grid-cols-2 gap-3">
<div class="bg-surface border border-surface-variant p-4 rounded-xl flex flex-col items-center justify-center text-center gap-1 hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-1 text-primary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-title-md text-[18px]">4.8</span>
</div>
<span class="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">120+ ratings</span>
</div>
<div class="bg-surface border border-surface-variant p-4 rounded-xl flex flex-col items-center justify-center text-center gap-1 hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-1 text-secondary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">recommend</span>
<span class="font-title-md text-[18px]">128</span>
</div>
<span class="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">Vouches</span>
</div>
<div class="bg-surface border border-surface-variant p-4 rounded-xl flex flex-col items-center justify-center text-center gap-1 hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-1 text-tertiary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">location_on</span>
<span class="font-title-md text-[18px]">350m</span>
</div>
<span class="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">Distance</span>
</div>
<div class="bg-surface border border-surface-variant p-4 rounded-xl flex flex-col items-center justify-center text-center gap-1 hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-1 text-tertiary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">history</span>
<span class="font-title-md text-[18px]">2 Yrs</span>
</div>
<span class="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">Selling</span>
</div>
</div>
<!-- About & Details -->
<div class="bg-surface rounded-2xl border border-surface-variant overflow-hidden flex flex-col">
<div class="p-5 border-b border-surface-variant">
<h3 class="font-title-md text-[18px] text-on-surface mb-4">About the Vendor</h3>
<div class="flex flex-col gap-4">
<div class="flex items-start justify-between">
<span class="font-body-md text-[14px] text-on-surface-variant">Vendor Type</span>
<span class="font-label-md text-[14px] text-on-surface flex items-center gap-1.5">
<span class="material-symbols-outlined text-[18px] text-secondary">home</span> Home Kitchen
                                        </span>
</div>
<div class="flex items-start justify-between">
<span class="font-body-md text-[14px] text-on-surface-variant">Experience</span>
<span class="font-label-md text-[14px] text-on-surface flex items-center gap-1.5">
<span class="material-symbols-outlined text-[18px] text-secondary">workspace_premium</span> Since 2022
                                        </span>
</div>
<div class="mt-2 p-3 bg-surface-container-low rounded-xl flex items-start gap-3 border border-surface-variant/50">
<span class="material-symbols-outlined text-[20px] text-tertiary mt-0.5">health_and_safety</span>
<div class="flex flex-col gap-0.5">
<span class="font-label-md text-[14px] text-on-surface">Self-declared Hygiene</span>
<span class="font-body-md text-[12px] text-on-surface-variant">Not officially verified by platform</span>
</div>
</div>
</div>
</div>
<div class="p-5 bg-surface-container-lowest">
<p class="font-body-md text-[14px] text-on-surface-variant italic leading-relaxed relative">
<span class="text-4xl text-surface-variant absolute -top-4 -left-2 select-none">"</span>
<span class="relative z-10">I love sharing the meals I cook for my family with the neighborhood. Everything is made fresh daily with simple, quality ingredients.</span>
</p>
</div>
</div>
<!-- Quick Reviews Summary -->
<div class="bg-surface rounded-2xl border border-surface-variant p-5">
<div class="flex items-center justify-between mb-4">
<h3 class="font-title-md text-[16px] text-on-surface">Recent Reviews</h3>
<button class="font-label-md text-[13px] text-primary hover:underline">View All</button>
</div>
<div class="flex flex-col gap-4">
<div class="flex flex-col gap-2">
<div class="flex justify-between items-center">
<div class="flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-label-sm text-[10px]">R</div>
<span class="font-label-md text-[13px] text-on-surface font-medium">Rahul M.</span>
</div>
<div class="flex text-primary text-[12px]">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<p class="font-body-md text-[13px] text-on-surface-variant">"Fresh and delicious! The Rajma tastes exactly like my mom makes it."</p>
</div>
<div class="h-px w-full bg-surface-variant/50"></div>
<div class="flex flex-col gap-2">
<div class="flex justify-between items-center">
<div class="flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-[10px]">S</div>
<span class="font-label-md text-[13px] text-on-surface font-medium">Sneha P.</span>
</div>
<div class="flex text-primary text-[12px]">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px] text-primary/30" style="font-variation-settings: 'FILL' 1;">star_half</span>
</div>
</div>
<p class="font-body-md text-[13px] text-on-surface-variant">"Perfect home taste. Very comforting."</p>
</div>
</div>
</div>
<div class="flex justify-center py-2">
<button class="font-label-md text-[13px] text-on-surface-variant/60 flex items-center gap-1.5 hover:text-on-surface transition-colors">
<span class="material-symbols-outlined text-[16px]">flag</span> Report this vendor
                            </button>
</div>
</div>
</div>
</div>
</div>
<!-- Mobile Sticky Footer CTA (hidden on desktop) -->
<div class="md:hidden fixed bottom-0 inset-x-0 p-container-margin bg-surface/90 backdrop-blur-xl border-t border-surface-variant shadow-[0_-4px_24px_rgba(0,0,0,0.05)] pb-safe z-40">
<button class="w-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-[16px] py-4 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md">
                Order from Anjali's Kitchen
                <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
</button>
</div>
</main>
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
