<script setup lang="ts">
/**
 * YouTubeFacade — a lightweight, mobile-first embed.
 * Renders only the poster + a play affordance until tapped; the real iframe
 * (and all of YouTube's weight) loads on demand. The video id is the single
 * parametric "host" input, so works are fully data-driven.
 */
import { youtubeId } from '~/lib/youtube'

const props = defineProps<{
  youtubeId: string
  poster?: string
  title: string
}>()

const playing = ref(false)

// Normalise whatever the studio stored (link or bare id) to the 11-char id.
const vid = computed(() => youtubeId(props.youtubeId) ?? props.youtubeId)

// maxres isn't guaranteed to exist; hq always does — fall back on error.
const thumb = ref(props.poster || `https://i.ytimg.com/vi/${vid.value}/maxresdefault.jpg`)
const onThumbError = () => {
  if (!props.poster) thumb.value = `https://i.ytimg.com/vi/${vid.value}/hqdefault.jpg`
}

const embedSrc = computed(
  () =>
    `https://www.youtube-nocookie.com/embed/${vid.value}` +
    `?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
)
</script>

<template>
  <div class="group relative aspect-video w-full overflow-hidden bg-black/40 ring-1 ring-line">
    <iframe
      v-if="playing"
      :src="embedSrc"
      :title="title"
      class="absolute inset-0 h-full w-full"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
    <button
      v-else
      type="button"
      class="absolute inset-0 h-full w-full cursor-pointer"
      :aria-label="`Play ${title}`"
      @click="playing = true"
    >
      <img
        :src="thumb"
        :alt="title"
        loading="lazy"
        class="h-full w-full scale-[1.02] object-cover opacity-80 transition-all duration-700 ease-luxe group-hover:scale-100 group-hover:opacity-100"
        @error="onThumbError"
      />
      <span class="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
      <!-- Play glyph -->
      <span
        class="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-foreground/30 bg-background/30 backdrop-blur-sm transition-all duration-500 ease-luxe group-hover:scale-110 group-hover:border-accent group-hover:bg-background/50"
      >
        <svg viewBox="0 0 24 24" class="ml-0.5 h-5 w-5 fill-foreground" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  </div>
</template>
