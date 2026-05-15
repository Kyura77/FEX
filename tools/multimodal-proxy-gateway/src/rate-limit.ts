const buckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(agent: string) {
  const now = Date.now();
  const limit = Number(process.env.FEX_MAX_REQUESTS_PER_MINUTE ?? 20);
  const bucket = buckets.get(agent) ?? { count: 0, resetAt: now + 60_000 };
  if (now > bucket.resetAt) { bucket.count = 0; bucket.resetAt = now + 60_000; }
  bucket.count++;
  buckets.set(agent, bucket);
  return { ok: bucket.count <= limit, remaining: Math.max(0, limit - bucket.count), resetAt: bucket.resetAt };
}
