"use client";

// Keep the original game display identity without connecting the Ministry build to Big Brothers data.
export function subscribeSettings(callback: (settings: Record<string, unknown>) => void, _onError?: (error: Error) => void) {
  callback({ businessName: "Big Brothers Car Wash" });
  return () => {};
}
