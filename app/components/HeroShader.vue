<script setup lang="ts">
/**
 * HeroShader — the "alex" wordmark rendered as live, reflective liquid chrome.
 *
 * A fullscreen WebGL2 quad runs a domain-warped fbm field mapped to a metallic,
 * faintly iridescent surface. The "alex" art is sampled as an alpha mask so the
 * chrome only shows through the strokes (treating the mark as a path/silhouette).
 * Mouse position drifts the reflection across the letters. Falls back to the
 * static image when WebGL is unavailable or reduced-motion is requested.
 */
import maskUrl from '~/assets/img/alex.png'

const canvas = ref<HTMLCanvasElement | null>(null)
const ready = ref(false)

const VERT = /* glsl */ `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`

const FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;

uniform vec2  u_res;
uniform vec2  u_texRes;
uniform float u_time;
uniform vec2  u_mouse;
uniform float u_mix;   // 0 = molten red (origin) · 1 = chrome (destination)
uniform sampler2D u_mask;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1,0)), c = hash(i + vec2(0,1)), d = hash(i + vec2(1,1));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
vec3 pal(float t){ return 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + t)); }

void main(){
  float canvasA = u_res.x / u_res.y;
  float texA = u_texRes.x / u_texRes.y;

  // "contain" fit of the mark, with a touch of breathing room (markScale).
  float markScale = 0.92;
  vec2 muv = (v_uv - 0.5) / markScale;
  if (canvasA > texA) muv.x *= canvasA / texA;
  else                muv.y *= texA / canvasA;
  muv += 0.5;

  float ink = 0.0;
  if (muv.x > 0.0 && muv.x < 1.0 && muv.y > 0.0 && muv.y < 1.0) {
    vec4 m = texture(u_mask, vec2(muv.x, 1.0 - muv.y));
    float luma = dot(m.rgb, vec3(0.299, 0.587, 0.114));
    // Robust to both transparent-bg and white-bg encodings of the mark.
    ink = m.a * (1.0 - luma);
  }
  float mask = smoothstep(0.12, 0.5, ink);
  if (mask <= 0.001) { fragColor = vec4(0.0); return; }

  // Aspect-correct field coordinate + mouse-driven reflection drift.
  vec2 cp = (v_uv - 0.5);
  cp.x *= canvasA;
  vec2 p = cp * 1.6 + u_mouse * 0.35 + vec2(u_time * 0.02, 0.0);

  vec2 q = vec2(fbm(p), fbm(p + vec2(5.2, 1.3)));
  vec2 r = vec2(
    fbm(p + 1.7 * q + vec2(u_time * 0.05, 0.0)),
    fbm(p + 1.7 * q + vec2(8.3, 2.8))
  );
  float field = fbm(p + 2.0 * r);
  float warp = length(r);

  // Polished-metal banding → studio reflection streaks.
  float bands = sin(field * 9.0 + warp * 3.0 - u_time * 0.15);
  float metal = smoothstep(-0.25, 1.0, bands * 0.5 + 0.5);

  // ── Chrome (destination) — liquid silver + faint iridescence ──
  vec3 silver = mix(vec3(0.015), vec3(0.96), metal);
  vec3 irid = pal(field * 0.6 + u_time * 0.03);
  vec3 chrome = silver * mix(vec3(1.0), irid, 0.16);
  chrome = mix(chrome, chrome * vec3(1.06, 0.99, 0.80), smoothstep(0.72, 1.0, metal) * 0.45);
  chrome = mix(chrome, chrome * vec3(0.80, 1.0, 0.90), smoothstep(0.0, 0.28, metal) * 0.30);
  chrome += vec3(smoothstep(0.93, 1.0, metal)) * 0.35;

  // ── High-energy red plasma (origin) — night-vision laser, photons ──
  // Coherent laser streaks + sparkling photons over a maroon→scarlet core, so
  // the red phase reads as charged energy rather than a flat fill.
  float beam = sin(field * 22.0 - u_time * 1.3 + warp * 5.0);
  beam = smoothstep(0.5, 1.0, beam * 0.5 + 0.5);
  float photons = pow(noise(p * 14.0 + u_time * 1.6), 8.0);
  vec3 plasma = mix(vec3(0.07, 0.0, 0.012), vec3(1.0, 0.13, 0.06), metal);
  plasma += vec3(1.0, 0.27, 0.12) * beam * 0.85;                        // laser streak glow
  plasma += vec3(1.0, 0.60, 0.40) * photons * 1.3;                      // photon sparkle
  plasma += vec3(0.90, 0.05, 0.03) * smoothstep(0.30, 1.0, metal) * 0.5; // hot core bloom

  // ── Phase change (red → chrome) as a chemical reaction front ──
  // The conversion sweeps the mark like crystallization/annealing: each pixel
  // flips on a field-jittered threshold, and the moving boundary flares with
  // released energy — a white-hot photon edge — not a flat cross-fade.
  float grain = noise(p * 6.0 + u_time * 0.35);
  float coord = clamp(field, 0.0, 1.0) * 0.7 + grain * 0.3;
  float prog = u_mix * 1.3 - 0.15;                  // guarantees full red ↔ full chrome
  float front = smoothstep(coord - 0.13, coord + 0.13, prog);
  vec3 col = mix(plasma, chrome, front);
  float edge = pow(max(1.0 - abs(front - 0.5) * 2.0, 0.0), 2.5);
  edge *= smoothstep(0.0, 0.06, u_mix) * smoothstep(1.0, 0.93, u_mix);  // only while reacting
  col += vec3(1.0, 0.92, 0.78) * edge * 1.1;        // released energy at the boundary

  fragColor = vec4(col * mask, mask);
}`

onMounted(() => {
  const el = canvas.value
  if (!el) return

  const gl = el.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true })
  if (!gl) return // fallback <img> stays visible

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s))
    }
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.bindAttribLocation(prog, 0, 'a_pos')
  gl.linkProgram(prog)
  gl.useProgram(prog)

  // Fullscreen quad.
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const u = {
    res: gl.getUniformLocation(prog, 'u_res'),
    texRes: gl.getUniformLocation(prog, 'u_texRes'),
    time: gl.getUniformLocation(prog, 'u_time'),
    mouse: gl.getUniformLocation(prog, 'u_mouse'),
    mix: gl.getUniformLocation(prog, 'u_mix'),
    mask: gl.getUniformLocation(prog, 'u_mask'),
  }

  // Two-phase reveal: the red mark holds — alive and reactive — then slowly
  // cross-fades to chrome. Clock anchors to when the mask actually appears.
  const RED_HOLD = 3.0 // s of charged red before the reaction starts
  const RED_FADE = 4.5 // s for the reaction front to sweep red → chrome
  let revealAt = 0 // performance.now() when the mark first shows

  // Mask texture.
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]))
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.src = maskUrl
  let texRes: [number, number] = [16, 9]
  img.onload = () => {
    texRes = [img.naturalWidth, img.naturalHeight]
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    ready.value = true
    revealAt = performance.now()
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
    mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  let dpr = 1
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.floor(el.clientWidth * dpr))
    const h = Math.max(1, Math.floor(el.clientHeight * dpr))
    if (el.width !== w || el.height !== h) {
      el.width = w
      el.height = h
      gl.viewport(0, 0, w, h)
    }
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  gl.uniform1i(u.mask, 0)

  let frame = 0
  const t0 = performance.now()
  const render = (now: number) => {
    resize()
    mouse.x += (mouse.tx - mouse.x) * 0.06
    mouse.y += (mouse.ty - mouse.y) * 0.06
    gl.uniform2f(u.res, el.width, el.height)
    gl.uniform2f(u.texRes, texRes[0], texRes[1])
    gl.uniform1f(u.time, reduce ? 6.0 : (now - t0) / 1000)
    gl.uniform2f(u.mouse, mouse.x, mouse.y)
    // Hold red, then ease to chrome. Reduced-motion rests on the chrome state.
    let phase = 1.0
    if (!reduce && revealAt) {
      const raw = Math.min(1, Math.max(0, (now - revealAt) / 1000 - RED_HOLD) / RED_FADE)
      phase = raw * raw * (3 - 2 * raw) // smoothstep ease
    }
    gl.uniform1f(u.mix, phase)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (!reduce) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    ro.disconnect()
    window.removeEventListener('pointermove', onMove)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  })
})
</script>

<template>
  <div class="relative h-full w-full">
    <canvas ref="canvas" class="absolute inset-0 h-full w-full" aria-hidden="true" />
    <!-- Fallback / pre-paint: the mark itself, faded out once chrome is live. -->
    <img
      :src="maskUrl"
      alt="alex"
      draggable="false"
      class="pointer-events-none absolute inset-0 m-auto h-auto w-[92%] select-none object-contain transition-opacity duration-700"
      :class="ready ? 'opacity-0' : 'opacity-90'"
    />
  </div>
</template>
