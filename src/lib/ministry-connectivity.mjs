/**
 * Checks whether the Ministry app's same-origin server is reachable.
 * This does not claim Firebase/Firestore is reachable; the probe is deliberately
 * limited to the app endpoint and bypasses HTTP caches.
 */
export async function probeMinistryConnectivity(fetchImpl = fetch) {
  try {
    const response = await fetchImpl("/api/connectivity", {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return false;
    const payload = await response.json();
    return payload?.ok === true && payload?.service === "ministry-os-connectivity";
  } catch {
    return false;
  }
}
