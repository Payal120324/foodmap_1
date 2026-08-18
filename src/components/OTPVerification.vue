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
    <main class="w-full flex items-center justify-center min-h-screen"><div class="flex flex-col w-full h-full min-h-[calc(100vh-64px)] justify-center items-center px-container-margin relative overflow-hidden">
<!-- Background Decor -->
<div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
<div class="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
<div class="w-full max-w-[480px] relative z-10 flex flex-col gap-stack-lg">
<!-- Header Section -->
<div class="flex flex-col items-center text-center gap-stack-sm mb-stack-lg">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-stack-md shadow-sm">
<span class="material-symbols-outlined text-[32px] text-primary" style="font-variation-settings: 'FILL' 1;">
                    phonelink_ring
                </span>
</div>
<h1 class="font-display-lg text-display-lg text-on-surface">Verify your number</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-[320px]">
                We sent a 6-digit code to <span class="font-semibold text-on-surface whitespace-nowrap">+91 98765 43210</span>
</p>
</div>
<!-- OTP Form Section -->
<form class="flex flex-col gap-section-gap w-full bg-surface-container p-container-margin rounded-xl shadow-md" id="otp-form">
<div class="flex flex-col gap-stack-md">
<label class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider pl-1">
                    Enter Verification Code
                </label>
<div class="flex justify-between items-center gap-2 w-full" id="otp-inputs">
<!-- OTP Inputs -->
<input autocomplete="one-time-code" class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="0" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
<input class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="1" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
<input class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="2" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
<div class="w-2 h-0.5 bg-tertiary-fixed-dim rounded-full flex-shrink-0 mx-1"></div>
<input class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="3" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
<input class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="4" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
<input class="w-12 h-14 bg-surface rounded-lg text-center font-display-lg text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all duration-200" data-index="5" inputmode="numeric" maxlength="1" pattern="[0-9]*" type="text">
</div>
</div>
<!-- Action Buttons -->
<div class="flex flex-col gap-stack-md w-full mt-stack-md">
<button class="w-full h-14 bg-primary text-on-primary font-label-md text-title-md rounded-lg shadow-md hover:bg-surface-tint active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed" id="verify-btn" type="submit">
<span>Verify Number</span>
<span class="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
</button>
</div>
</form>
<!-- Auxiliary Links -->
<div class="flex flex-col items-center gap-stack-sm mt-stack-md">
<div class="flex items-center gap-2 font-body-md text-body-md text-on-surface-variant">
<span>Didn't receive code?</span>
<button class="font-label-md text-label-md text-primary hover:text-surface-tint transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">
                    Resend code
                </button>
</div>
<button class="font-label-sm text-label-sm text-secondary hover:text-on-surface transition-colors mt-stack-sm flex items-center gap-1 group">
<span class="material-symbols-outlined text-[16px] transition-transform group-hover:-rotate-12">edit</span>
                Change number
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
