<script setup lang="ts">
/**
 * Devtools — a Cmd+K, iced/imgui-style design surface for this portfolio.
 *
 * Feature-flagged: only mounts in `nuxt dev` or when the URL carries
 * `?devtools` (so a client can open it on the live preview to verify, while
 * normal visitors never see it). Everything here is the tool's own chrome —
 * it deliberately uses hardcoded styles, never the site's design tokens, so
 * editing the site can't restyle the panel.
 *
 * Drag sliders → tokens mutate → the page reflows live (WYSIWYG). Edit each
 * breakpoint independently, audition Google fonts, overlay grid/baseline/box
 * guides like a 2016 hand-coder, then copy/download the config per breakpoint.
 */
import { CONTROLS, BREAKPOINTS, SANS_FONTS, MONO_FONTS, ALL_CONTROLS, unitFor } from '~/composables/useDevtools'
import type { BpId } from '~/composables/useDevtools'

const enabled = ref(false)
const { state, init, reset, val, setVal, compile, json } = useDevtools()

const copied = ref('')
let copyTimer: ReturnType<typeof setTimeout> | undefined

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    state.value.open = !state.value.open
  } else if (e.key === 'Escape' && state.value.open) {
    state.value.open = false
  }
}

onMounted(() => {
  enabled.value = import.meta.dev || new URLSearchParams(window.location.search).has('devtools')
  if (!enabled.value) return
  init()
  // Default the edit tab to the breakpoint you're actually looking at.
  state.value.editBp = state.value.activeBp
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

// Keep the page-wide outline overlay in sync with the toggle.
watch(
  () => enabled.value && state.value.overlays.outline,
  (on) => {
    if (import.meta.server) return
    document.documentElement.classList.toggle('dt-outline-on', !!on)
  },
)

// While the panel is open, reserve room on the right so it never sits on top
// of the design — the content slides clear and you tune parameters against the
// real layout, not a half-hidden one. (Wide viewports only; see CSS below.)
watch(
  () => enabled.value && state.value.open,
  (on) => {
    if (import.meta.server) return
    document.documentElement.classList.toggle('dt-docked', !!on)
  },
)

function num(e: Event) {
  return parseFloat((e.target as HTMLInputElement).value)
}

async function copy(kind: 'css' | 'json') {
  const text = kind === 'css' ? compile() : json()
  try {
    await navigator.clipboard.writeText(text)
    copied.value = kind
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = ''), 1400)
  } catch {
    /* clipboard blocked — download still works */
  }
}

function download() {
  const blob = new Blob([compile()], { type: 'text/css' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'alex-design-tokens.css'
  a.click()
  URL.revokeObjectURL(url)
}

function setBp(id: BpId) {
  state.value.editBp = id
}

const ov = computed(() => state.value.overlays)
</script>

<template>
  <ClientOnly>
    <template v-if="enabled">
      <!-- ── Visual overlays (page layer, never interactive) ── -->
      <div class="dt-overlays" aria-hidden="true">
        <div
          v-if="ov.columns"
          class="dt-cols"
          :style="{ paddingLeft: 'var(--nav-gutter)', paddingRight: 'var(--shell-x)' }"
        >
          <div
            class="dt-cols-inner"
            :style="{ maxWidth: 'var(--work-max)', gridTemplateColumns: `repeat(${ov.cols}, 1fr)`, gap: ov.gutter + 'px' }"
          >
            <span v-for="i in ov.cols" :key="i" class="dt-col" />
          </div>
        </div>
        <div
          v-if="ov.baseline"
          class="dt-baseline"
          :style="{ backgroundSize: `100% ${ov.baselineSize}px` }"
        />
      </div>

      <!-- ── Trigger pill (only chrome left on screen when closed) ── -->
      <button v-if="!state.open" class="dt-pill" type="button" @click="state.open = true">
        <span class="dt-kbd">⌘K</span> design
      </button>

      <!-- ── Panel ── -->
      <aside v-if="state.open" class="dt-panel" data-lenis-prevent>
        <header class="dt-head">
          <div class="dt-title">
            <span class="dt-dot" /> design tools
          </div>
          <button class="dt-x" type="button" aria-label="Close" @click="state.open = false">✕</button>
        </header>

        <!-- Breakpoint tabs -->
        <div class="dt-bps">
          <button
            v-for="b in BREAKPOINTS"
            :key="b.id"
            type="button"
            class="dt-bp"
            :class="{ on: state.editBp === b.id, live: state.activeBp === b.id }"
            @click="setBp(b.id)"
          >
            {{ b.label }}
            <span v-if="state.activeBp === b.id" class="dt-livedot" title="current viewport" />
          </button>
        </div>

        <div class="dt-scroll">
          <!-- Fonts -->
          <section class="dt-sec">
            <h4 class="dt-h">Fonts</h4>
            <label class="dt-field">
              <span>Display</span>
              <input v-model="state.fontSans" list="dt-sans" class="dt-input" spellcheck="false" />
            </label>
            <label class="dt-field">
              <span>Mono</span>
              <input v-model="state.fontMono" list="dt-mono" class="dt-input" spellcheck="false" />
            </label>
            <label class="dt-field">
              <span>Nav labels</span>
              <input v-model="state.fontNav" list="dt-all" class="dt-input" spellcheck="false" />
            </label>
            <datalist id="dt-sans"><option v-for="f in SANS_FONTS" :key="f" :value="f" /></datalist>
            <datalist id="dt-mono"><option v-for="f in MONO_FONTS" :key="f" :value="f" /></datalist>
            <datalist id="dt-all"><option v-for="f in [...MONO_FONTS, ...SANS_FONTS]" :key="f" :value="f" /></datalist>
            <p class="dt-hint">Type any Google Font name — it loads live.</p>
          </section>

          <!-- Token sliders -->
          <section v-for="g in CONTROLS" :key="g.group" class="dt-sec">
            <h4 class="dt-h">{{ g.group }}</h4>
            <div v-for="c in g.items" :key="c.key" class="dt-row">
              <div class="dt-rowtop">
                <span class="dt-label">{{ c.label }}</span>
                <span class="dt-val">{{ val(c.key) }}<i>{{ c.unit }}</i></span>
              </div>
              <div class="dt-slider">
                <input
                  type="range"
                  :min="c.min"
                  :max="c.max"
                  :step="c.step"
                  :value="val(c.key)"
                  @input="setVal(c.key, num($event))"
                />
                <input
                  type="number"
                  class="dt-numin"
                  :min="c.min"
                  :max="c.max"
                  :step="c.step"
                  :value="val(c.key)"
                  @input="setVal(c.key, num($event))"
                />
              </div>
            </div>
          </section>

          <!-- Overlays -->
          <section class="dt-sec">
            <h4 class="dt-h">Guides</h4>
            <label class="dt-check"><input v-model="ov.columns" type="checkbox" /> Column grid</label>
            <div v-if="ov.columns" class="dt-sub">
              <label class="dt-field"><span>Columns</span><input v-model.number="ov.cols" type="number" min="1" max="24" class="dt-numin" /></label>
              <label class="dt-field"><span>Gutter</span><input v-model.number="ov.gutter" type="number" min="0" max="80" class="dt-numin" /></label>
            </div>
            <label class="dt-check"><input v-model="ov.baseline" type="checkbox" /> Baseline grid</label>
            <div v-if="ov.baseline" class="dt-sub">
              <label class="dt-field"><span>Step</span><input v-model.number="ov.baselineSize" type="number" min="2" max="48" class="dt-numin" /></label>
            </div>
            <label class="dt-check"><input v-model="ov.outline" type="checkbox" /> Box outlines</label>
          </section>
        </div>

        <!-- Actions -->
        <footer class="dt-foot">
          <button class="dt-btn" type="button" @click="copy('css')">{{ copied === 'css' ? 'copied ✓' : 'copy CSS' }}</button>
          <button class="dt-btn" type="button" @click="copy('json')">{{ copied === 'json' ? 'copied ✓' : 'JSON' }}</button>
          <button class="dt-btn" type="button" @click="download">↓ .css</button>
          <button class="dt-btn dt-reset" type="button" @click="reset">reset</button>
        </footer>
      </aside>
    </template>
  </ClientOnly>
</template>

<style scoped>
/* Self-contained chrome — fixed sizes, never the site tokens. */
.dt-panel,
.dt-pill,
.dt-panel * {
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  box-sizing: border-box;
}

.dt-overlays {
  position: fixed;
  inset: 0;
  z-index: 9990;
  pointer-events: none;
}
.dt-cols {
  position: absolute;
  inset: 0;
}
.dt-cols-inner {
  height: 100%;
  margin: 0 auto;
  display: grid;
}
.dt-col {
  background: rgba(120, 200, 160, 0.06);
  border-left: 1px solid rgba(120, 200, 160, 0.28);
  border-right: 1px solid rgba(120, 200, 160, 0.28);
}
.dt-baseline {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 0 1px, transparent 1px 100%);
}

/* Trigger pill */
.dt-pill {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 9991;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: #cfd6d2;
  background: rgba(14, 16, 18, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  backdrop-filter: blur(8px);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}
.dt-pill:hover {
  color: #fff;
  border-color: rgba(120, 200, 160, 0.5);
}
.dt-kbd {
  padding: 1px 5px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 4px;
  font-size: 10px;
}

/* Panel */
.dt-panel {
  position: fixed;
  top: 14px;
  right: 14px;
  bottom: 14px;
  z-index: 9999;
  width: 320px;
  display: flex;
  flex-direction: column;
  color: #d7ddd9;
  background: rgba(12, 14, 16, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(14px);
  overflow: hidden;
}
.dt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.dt-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #aeb6b1;
}
.dt-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6fce9f;
  box-shadow: 0 0 8px #6fce9f;
}
.dt-x {
  background: none;
  border: none;
  color: #7d847f;
  cursor: pointer;
  font-size: 13px;
}
.dt-x:hover {
  color: #fff;
}

.dt-bps {
  display: flex;
  gap: 4px;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
.dt-bp {
  position: relative;
  flex: 1;
  padding: 6px 4px;
  font-size: 10px;
  color: #8b938e;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid transparent;
  border-radius: 6px;
  cursor: pointer;
}
.dt-bp.on {
  color: #eafff3;
  background: rgba(120, 200, 160, 0.12);
  border-color: rgba(120, 200, 160, 0.4);
}
.dt-livedot {
  position: absolute;
  top: 3px;
  right: 4px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #f0b659;
}

.dt-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 4px 14px 14px;
}
.dt-scroll::-webkit-scrollbar {
  width: 8px;
}
.dt-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 8px;
}

.dt-sec {
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.dt-h {
  margin: 0 0 10px;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #6f776f;
}

.dt-row {
  margin-bottom: 12px;
}
.dt-rowtop {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 5px;
}
.dt-label {
  font-size: 11px;
  color: #c4ccc6;
}
.dt-val {
  font-size: 11px;
  color: #6fce9f;
}
.dt-val i {
  color: #5d6560;
  font-style: normal;
}
.dt-slider {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dt-slider input[type='range'] {
  flex: 1;
  height: 3px;
  -webkit-appearance: none;
  appearance: none;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 3px;
  cursor: pointer;
}
.dt-slider input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #6fce9f;
  border: 2px solid #0c0e10;
  cursor: pointer;
}
.dt-numin {
  width: 56px;
  padding: 3px 6px;
  font-size: 11px;
  color: #d7ddd9;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 5px;
  font-family: inherit;
}

.dt-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 11px;
  color: #c4ccc6;
}
.dt-input {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  font-size: 11px;
  color: #eafff3;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 5px;
  font-family: inherit;
}
.dt-hint {
  margin: 4px 0 0;
  font-size: 10px;
  color: #6f776f;
}
.dt-check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 11px;
  color: #c4ccc6;
  cursor: pointer;
}
.dt-sub {
  display: flex;
  gap: 10px;
  margin: 0 0 10px 22px;
}

.dt-foot {
  display: flex;
  gap: 6px;
  padding: 10px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.dt-btn {
  flex: 1;
  padding: 7px 4px;
  font-size: 10.5px;
  color: #cfd6d2;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
}
.dt-btn:hover {
  color: #fff;
  border-color: rgba(120, 200, 160, 0.45);
}
.dt-reset {
  flex: 0 0 auto;
  color: #c98b8b;
}
</style>

<!-- Page-level overlays (non-scoped so they can reach the site DOM). -->
<style>
.dt-outline-on [data-snap],
.dt-outline-on header,
.dt-outline-on h3,
.dt-outline-on .meta-type,
.dt-outline-on nav[aria-label='Sections'] {
  outline: 1px dashed rgba(120, 200, 160, 0.45);
  outline-offset: -1px;
}

/* Docked panel: reserve right-hand room so the design clears the panel
   instead of hiding behind it. Only where the viewport is wide enough to
   dock — on narrow screens the panel floats and content stays full-bleed. */
@media (min-width: 900px) {
  .dt-docked [data-snap] {
    padding-right: 360px;
    transition: padding-right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }
}
</style>
