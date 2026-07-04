<script setup lang="ts">
/**
 * ContactSection — the closing full-viewport panel. A small glowing wire-grid
 * glyph (echoing the mockup's footer mark) sits above the email + note.
 */
import type { SiteSettings } from '~/types/content'

defineProps<{ contact: SiteSettings['contact'] }>()
</script>

<template>
  <section
    data-snap
    data-nav="contact"
    class="relative flex min-h-[100svh] w-full snap-start flex-col items-center justify-center shell-x nav-gutter"
  >
    <div v-reveal class="reveal mx-auto flex max-w-xl flex-col items-center gap-[var(--contact-gap)] text-center">
      <span class="meta-type">Contact</span>
      <span
        class="grid h-16 w-24 grid-cols-6 grid-rows-4 opacity-80"
        style="filter: drop-shadow(0 0 10px var(--accent))"
        aria-hidden="true"
      >
        <span v-for="i in 24" :key="i" class="border border-accent/60" />
      </span>
      <a
        :href="`mailto:${contact.email}`"
        class="tracking-wide text-foreground underline-offset-8 transition-colors duration-500 ease-luxe hover:text-accent hover:underline"
        style="font-size: var(--contact)"
      >
        {{ contact.email }}
      </a>
      <p class="meta-type">{{ contact.note }}</p>
    </div>

    <!-- Builder's signature — pinned to the base of the closing panel. -->
    <a
      href="https://stussysenik.com"
      target="_blank"
      rel="noopener noreferrer"
      class="meta-type absolute inset-x-0 bottom-6 mx-auto w-fit transition-colors duration-500 ease-luxe hover:text-accent"
    >
      — Designed and engineered by Stüssy Senik ↗
    </a>
  </section>
</template>
