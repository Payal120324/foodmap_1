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
    <main class="w-full flex items-center justify-center min-h-screen"><div class="flex flex-col w-full h-full min-h-[calc(100vh-64px)] justify-center px-4 md:px-12 py-12">
<div class="max-w-[1000px] w-full mx-auto">
<!-- Header Section -->
<div class="text-center mb-16 relative z-10">
<h1 class="font-display-lg text-display-lg text-on-surface mb-4 tracking-tight">How will you use FoodMap?</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Choose how you want to experience your neighborhood food scene. You can always change this later.</p>
</div>
<!-- Role Selection Cards -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" id="role-selection-group">
<!-- Resident Card -->
<button class="group relative flex flex-col items-start p-8 rounded-xl bg-surface-container hover:bg-surface-container-high transition-all duration-300 shadow-sm hover:shadow-md outline-none focus:ring-2 focus:ring-primary text-left overflow-hidden role-card" data-role="resident">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div class="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl">explore</span>
</div>
<h2 class="font-title-md text-title-md text-on-surface mb-2 relative z-10">Resident</h2>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Discover fresh, local food popping up around your neighborhood right now.</p>
<!-- Selection Indicator -->
<div class="absolute top-6 right-6 w-6 h-6 rounded-full bg-surface-variant border-2 border-outline-variant flex items-center justify-center transition-colors duration-200 indicator">
<span class="material-symbols-outlined text-sm text-surface-container-lowest opacity-0 check-icon" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
</button>
<!-- Vendor Card -->
<button class="group relative flex flex-col items-start p-8 rounded-xl bg-surface-container hover:bg-surface-container-high transition-all duration-300 shadow-sm hover:shadow-md outline-none focus:ring-2 focus:ring-primary text-left overflow-hidden role-card" data-role="vendor">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div class="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl">storefront</span>
</div>
<h2 class="font-title-md text-title-md text-on-surface mb-2 relative z-10">Vendor</h2>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Share what you're cooking today and reach hungry neighbors instantly.</p>
<!-- Selection Indicator -->
<div class="absolute top-6 right-6 w-6 h-6 rounded-full bg-surface-variant border-2 border-outline-variant flex items-center justify-center transition-colors duration-200 indicator">
<span class="material-symbols-outlined text-sm text-surface-container-lowest opacity-0 check-icon" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
</button>
<!-- Both Card -->
<button class="group relative flex flex-col items-start p-8 rounded-xl bg-surface-container hover:bg-surface-container-high transition-all duration-300 shadow-sm hover:shadow-md outline-none focus:ring-2 focus:ring-primary text-left overflow-hidden role-card" data-role="both">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div class="w-16 h-16 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl">swap_calls</span>
</div>
<h2 class="font-title-md text-title-md text-on-surface mb-2 relative z-10">Both</h2>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Get the full experience. Discover local eats and sell your own creations.</p>
<!-- Selection Indicator -->
<div class="absolute top-6 right-6 w-6 h-6 rounded-full bg-surface-variant border-2 border-outline-variant flex items-center justify-center transition-colors duration-200 indicator">
<span class="material-symbols-outlined text-sm text-surface-container-lowest opacity-0 check-icon" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
</button>
</div>
<!-- Action Section -->
<div class="flex justify-center">
<button class="bg-primary text-on-primary font-label-md text-label-md py-4 px-12 rounded-full shadow-md hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100 disabled:active:scale-100" disabled="" id="continue-btn">
        Continue to Map
      </button>
</div>
</div>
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
