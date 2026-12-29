# Ministry OS — offline and citizen notification requirements

**Branch:** `main`  
**Scope:** Citizen Account, Ministry Briefcase, citizen notifications and the approved app shell.

## Current source-level baseline

### App shell
- The Ministry service worker uses versioned Ministry shell and media caches.
- Public navigation uses a network-first strategy with a safe offline fallback.
- Private routes and API responses are not served from the public cache.
- The approved PWA identity and install flow must remain intact.

### Citizen Account
- The existing enquiry outbox is IndexedDB-backed and scoped to the signed-in Firebase UID.
- Stable enquiry IDs and Firestore transaction checks support duplicate-safe retry.
- A citizen can retain an enquiry locally and retry after reconnecting.
- Local queueing is not Ministry receipt. Full private account history and live status are not currently a complete offline snapshot.

### Ministry Briefcase
- The Briefcase currently depends on live Firestore for enquiries and service management.
- No durable, identity-scoped offline Briefcase snapshot and staff write queue are currently implemented.
- Staff changes must not be represented as saved while offline.

### Citizen notifications
- The service worker has a Firebase Messaging background display handler.
- Citizen device registration, opt-in/out, trusted Ministry event sending and a complete citizen update journey were not previously connected.
- The implementation must use authenticated server-side token registration and sending. Firebase Admin credentials must never be exposed to the client.

## Required behavior

1. Citizen Account remains recoverable offline without exposing another account's local data.
2. The Briefcase offers a useful private offline workspace, scoped to the authenticated staff identity and role.
3. Staff edits made offline remain visibly pending until server acceptance; reconnect sync must be duplicate-safe, conflict-aware and auditable.
4. Citizens control notification permission and account preference. A staff response or meaningful status change may generate one deduplicated notification for that citizen's registered devices.
5. Notification records remain available in Citizen Account. Invalid device tokens are retired. Opt-out prevents further sends.
6. The service worker and approved Ministry shell remain the stable application foundation.

## Verification boundary

Source assertions and CI do not prove installed-device behavior. Report automated checks, build, deployed browser behavior and physical-device offline/push tests as separate evidence. Never claim offline persistence, notification display or delivery unless it has actually been tested.
