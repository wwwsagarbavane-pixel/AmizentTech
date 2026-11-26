/**
 * Lightweight in-memory sliding-window rate limiter to protect the Gemini Free Tier quota.
 * Enforces both per-minute burst limits and per-day user caps with zero external dependencies.
 */

export function createRateLimiter({
  perMinute = 15,
  perDay = 100
} = {}) {
  const minuteBuckets = new Map();
  const dayBuckets = new Map();

  function pruneOld(timestamps, windowMs, now) {
    const cutoff = now - windowMs;
    while (timestamps.length > 0 && timestamps[0] <= cutoff) {
      timestamps.shift();
    }
  }

  // Periodic cleanup every 10 minutes to prevent unbounded map growth
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, list] of minuteBuckets.entries()) {
      pruneOld(list, 60_000, now);
      if (list.length === 0) minuteBuckets.delete(key);
    }
    for (const [key, list] of dayBuckets.entries()) {
      pruneOld(list, 86_400_000, now);
      if (list.length === 0) dayBuckets.delete(key);
    }
  }, 600_000);
  cleanupTimer.unref?.();

  return function rateLimitMiddleware(req, res, next) {
    const now = Date.now();
    const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
    const userId = typeof req.body?.userContext?.userId === 'string'
      ? req.body.userContext.userId.slice(0, 64)
      : 'anon';
    const key = `${clientIp}:${userId}`;

    const minList = minuteBuckets.get(key) || [];
    pruneOld(minList, 60_000, now);
    if (minList.length >= perMinute) {
      const retryAfterSeconds = Math.max(1, Math.ceil((minList[0] + 60_000 - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        retryAfterSeconds,
        error: `Too many requests. Please wait ${retryAfterSeconds}s before sending another message.`
      });
    }

    const dayList = dayBuckets.get(key) || [];
    pruneOld(dayList, 86_400_000, now);
    if (dayList.length >= perDay) {
      const retryAfterSeconds = Math.max(60, Math.ceil((dayList[0] + 86_400_000 - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        ok: false,
        code: 'DAILY_USER_LIMIT',
        retryAfterSeconds,
        error: 'Daily assistant request limit reached for your session. Please try again later or raise a support ticket in Settings -> Help & Support.'
      });
    }

    minList.push(now);
    dayList.push(now);
    minuteBuckets.set(key, minList);
    dayBuckets.set(key, dayList);

    res.setHeader('X-RateLimit-Remaining-Minute', String(perMinute - minList.length));
    res.setHeader('X-RateLimit-Remaining-Day', String(perDay - dayList.length));
    return next();
  };
}
