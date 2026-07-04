/**
 * Normalise any YouTube reference to its 11-char video id — mirror of the
 * front-end util (app/lib/youtube.ts). Kept as a tiny standalone copy because
 * the studio is a separate package; used here only to VALIDATE that whatever an
 * artist pastes resolves to a real id. Returns null when nothing valid is found.
 */
const ID_RE = /^[\w-]{11}$/
const PATH_RE = /\/(?:embed|shorts|live|v)\/([\w-]{11})/

export function youtubeId(input: string | undefined | null): string | null {
  const s = (input ?? '').trim()
  if (!s) return null
  if (ID_RE.test(s)) return s
  try {
    const url = new URL(s.includes('://') ? s : `https://${s}`)
    const host = url.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1, 12)
      return ID_RE.test(id) ? id : null
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v')
      if (v && ID_RE.test(v)) return v
      const m = url.pathname.match(PATH_RE)
      if (m) return m[1]!
    }
  } catch {
    // not a URL — fall through
  }
  return null
}
