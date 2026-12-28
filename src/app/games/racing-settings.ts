"use client";
export function subscribeSettings(callback: (settings: Record<string, unknown>) => void, _onError?: (error: Error) => void) { callback({ businessName: "Big Brothers Car Wash" }); return () => {}; }
