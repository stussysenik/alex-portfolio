<script setup lang="ts">
/**
 * WorkSection — one portfolio entry, sized to a full viewport so the snap
 * never reveals two at once. A mono index (the "extra" type layer) sits
 * opposite the parametric NAME / ARTIST headline; the YouTube facade carries
 * the moving image beneath. Long copy is balanced and tightly led so the
 * spacing holds up under real-length titles.
 */
import type { Work } from '~/types/content'

defineProps<{ work: Work }>()
</script>

<template>
  <section
    data-snap
    data-nav="work"
    class="flex min-h-[100svh] w-full snap-start flex-col justify-center shell-x nav-gutter py-[var(--work-pad-y)]"
  >
    <div v-reveal class="reveal mx-auto flex w-full max-w-[var(--work-max)] flex-col gap-[var(--stack-gap)]">
      <header class="flex items-end justify-between gap-[var(--head-gap)]">
        <span class="meta-type shrink-0 pb-1">— {{ work.index }}</span>
        <div class="min-w-0 text-right">
          <h3
            class="text-balance font-semibold text-accent"
            style="font-size: var(--title); line-height: var(--title-leading); letter-spacing: var(--title-tracking)"
          >
            {{ work.name }}
          </h3>
          <p
            class="mt-[var(--title-artist-gap)] text-balance font-mono uppercase text-muted"
            style="font-size: var(--artist); letter-spacing: var(--artist-tracking)"
          >
            {{ work.artist }}
          </p>
        </div>
      </header>

      <YouTubeFacade :youtube-id="work.youtubeId" :poster="work.poster" :title="`${work.name} — ${work.artist}`" />
    </div>
  </section>
</template>
