<script setup lang="ts">
/**
 * AmbientBackground — fixed, full-bleed atmosphere behind everything.
 * The dark hallway photo washed to near-black, a soft amber light-leak
 * anchored top-left near the wordmark, and a vignette to keep edges deep.
 * Purely decorative.
 */
import hallway from '~/assets/img/hallway.jpg'
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none fixed inset-0 -z-10 bg-background">
    <!-- <img :src="hallway" alt="" class="absolute inset-0 h-full w-full object-cover opacity-35" />
    <div
      class="absolute -left-[10%] -top-[8%] h-[55vh] w-[55vh] rounded-full opacity-50 blur-[120px]"
      style="background: radial-gradient(circle, var(--leak), transparent 65%)"
    /> -->
    <div
      class="absolute inset-0"
      style="background: radial-gradient(120% 80% at 50% 30%, transparent 40%, var(--background) 100%)"
    />
  </div>
</template>
