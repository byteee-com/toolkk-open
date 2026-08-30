"use client";

import { useCallback } from "react";

interface TrackingOptions {
  tool?: unknown;
  debounceMs?: number;
}

/** Keep widget compatibility without collecting analytics in the open build. */
export function useToolTracking(_options: TrackingOptions = {}) {
  void _options;
  const trackUsage = useCallback(() => undefined, []);
  return { trackUsage };
}
