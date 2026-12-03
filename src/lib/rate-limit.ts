/**
 * Per-IP rate limit kept in memory.
 *
 * Honest limit: on Vercel each serverless instance has its own memory, so this
 * stops a single noisy source but is not a hard global cap. The honeypot, the
 * 3-second check and Google's own limits sit behind it.
 */
type Options = { limit: number; windowMs: number };

const hits = new Map<string, number[]>();

export function rateLimit(
  key: string,
  { limit, windowMs }: Options,
  now: number = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { allowed: false, retryAfterSeconds: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);

  // Keep the map small.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit() {
  hits.clear();
}
