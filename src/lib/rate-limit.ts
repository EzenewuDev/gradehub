type Bucket = { count: number; ts: number }

const WINDOW_MS = 60_000
const MAX = 60
const buckets: Map<string, Bucket> =
  (globalThis as any).__rl || new Map<string, Bucket>()
;(globalThis as any).__rl = buckets

export function rateLimit(key: string, max = MAX, windowMs = WINDOW_MS) {
  const now = Date.now()
  const b = buckets.get(key)
  if (!b || now - b.ts > windowMs) {
    buckets.set(key, { count: 1, ts: now })
    return { ok: true }
  }
  if (b.count >= max) {
    return { ok: false, retryAfter: Math.ceil((b.ts + windowMs - now) / 1000) }
  }
  b.count += 1
  return { ok: true }
}

