<script setup lang="ts">
/**
 * SideNav — the fixed vertical rail on the left edge.
 * Labels are rotated to read bottom-to-top and stacked in order (Work, then
 * Contact). The active section is mirrored here: its label brightens and its
 * edge tick grows. Clicking glides to that section via Lenis, so the nav and
 * the viewport stay in lockstep.
 */
import type { SiteSettings } from '~/types/content'

defineProps<{ items: SiteSettings['nav'] }>()

const active = useScrollSpy()
const scrollTo = useScrollTo()
</script>

<template>
  <nav
    class="fixed inset-y-0 left-0 z-50 flex w-[var(--nav-w)] flex-col items-center justify-center gap-[var(--nav-stack)]"
    aria-label="Sections"
  >
    <button
      v-for="item in items"
      :key="item.to"
      type="button"
      class="group flex items-center gap-3 outline-none"
      :aria-current="active === item.to ? 'true' : undefined"
      @click="scrollTo(item.to)"
    >
      <!-- Edge tick — grows when the section is active. -->
      <span
        class="block w-px transition-all duration-500 ease-luxe"
        :class="
          active === item.to
            ? 'h-[var(--nav-tick)] bg-accent opacity-100'
            : 'h-[var(--nav-tick-idle)] bg-foreground opacity-25 group-hover:opacity-60'
        "
      />
      <span
        class="uppercase transition-colors duration-500 ease-luxe"
        :class="
          active === item.to ? 'text-foreground' : 'text-muted group-hover:text-foreground'
        "
        style="writing-mode: vertical-rl; transform: rotate(180deg); font-family: var(--font-nav); font-size: var(--nav-label)"
      >
        {{ item.label }}
      </span>
    </button>
  </nav>
</template>
