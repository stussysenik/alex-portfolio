<script setup lang="ts">
/**
 * The page — a vertical stack of full-viewport, snap-locked sections:
 *   hero (chrome "alex")  →  work ×N  →  contact
 * Content is pulled from the headless layer (Sanity or local seed); the edge
 * nav stays in sync via scroll-spy, and Lenis + section snapping give the
 * "one section at a time" silent-luxury feel.
 */
import { seedSettings, seedWorks } from '~/lib/seed'

const { data } = await useContent()

// Seed fallback for an empty/unreachable studio, so a fresh project (before
// the content import) is never a blank site.
const works = computed(() => (data.value?.works?.length ? data.value.works : seedWorks))
const settings = computed(() => data.value?.settings ?? seedSettings)

// Register mandatory section snapping once sections are in the DOM.
useSectionSnap()
</script>

<template>
  <div>
    <SideNav :items="settings.nav" />

    <main>
      <!-- Hero: live liquid-chrome wordmark. -->
      <section
        data-snap
        data-nav=""
        class="flex min-h-[100svh] w-full snap-start items-center justify-center shell-x nav-gutter"
      >
        <div class="h-[42vh] w-full max-w-3xl sm:h-[48vh]">
          <ClientOnly>
            <HeroShader />
            <template #fallback>
              <img
                src="~/assets/img/alex.png"
                alt="alex"
                class="h-full w-full object-contain opacity-90"
              />
            </template>
          </ClientOnly>
        </div>
      </section>

      <!-- Work entries. -->
      <WorkSection v-for="work in works" :key="work.id" :work="work" />

      <!-- Contact. -->
      <ContactSection :contact="settings.contact" />
    </main>
  </div>
</template>
