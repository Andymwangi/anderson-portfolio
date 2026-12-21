type Window = { count: number; resetsAt: number };

/**
 * Fixed-window limiter held in memory. Each server instance counts on its own,
 * so this slows a spammer down without guaranteeing an exact global limit.
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 5000,
}: {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const windows = new Map<string, Window>();

  return function allow(key: string, now = Date.now()): boolean {
    const current = windows.get(key);
    if (current && current.resetsAt > now) {
      current.count += 1;
      return current.count <= limit;
    }

    if (windows.size >= maxKeys) {
      for (const [k, w] of windows) if (w.resetsAt <= now) windows.delete(k);
      const oldest = windows.keys().next();
      if (windows.size >= maxKeys && !oldest.done) windows.delete(oldest.value);
    }
    windows.delete(key);
    windows.set(key, { count: 1, resetsAt: now + windowMs });
    return true;
  };
}
