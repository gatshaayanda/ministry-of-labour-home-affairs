# Ministry OS — offline and citizen notification requirements

**Branch:** `main`  
**Scope:** Citizen Account, Ministry Briefcase, citizen notifications and the approved app shell.

## Citizen Account

- Firestore persistent local cache is enabled in the Firebase client.
- The Citizen Account uses bundled Ministry service guidance when the live catalogue cannot load.
- Citizen enquiry drafts and saved service choices are retained on the device.
- Enquiries are written to a persistent IndexedDB outbox scoped to the authenticated citizen UID, with stable IDs and duplicate/cross-account checks.
- The offline recovery route displays only the signed-in UID's queued enquiries and retries after reconnect.
- Citizen enquiry history now attempts the server first and falls back to the Firestore local cache when the device is offline.
- Private account routes are not served from the public shell cache; offline navigation goes to the dedicated recovery route.

## Ministry Briefcase

- The approved `/admin` client-rendered access shell is precached separately from private Ministry records.
- The service worker may cache only the empty Briefcase shell, not staff enquiry or service data.
- A previously online-verified staff identity is retained on the same device, keyed to its Firebase UID, to permit opening the Briefcase offline. Online role verification remains authoritative and refreshes on reconnect.
- A staff-UID-scoped local snapshot stores the last successfully loaded service directory and enquiry register.
- Enquiry status and response changes can be queued locally. They are labelled pending and are never described as saved to Ministry records until Firestore accepts them.
- Reconnect sync rechecks the staff role against the live `admins/{uid}` record before replaying pending updates. Updates use stable operation data; citizen notification is requested only for meaningful changes after server acceptance.
- Service catalogue edits and destructive test-record actions remain online-only. The service directory can still be reviewed from the saved snapshot.

## Citizen notifications

- Citizen Account provides device opt-in/out controls and reads the saved account preference.
- Device tokens are registered through authenticated server routes; Firebase Admin credentials remain server-side.
- Authorised staff enquiry updates create a deduplicated citizen notification record and submit push messages to registered devices.
- The Citizen Account displays recent notification history and handles foreground push display. The service worker handles background messages.
- Invalid FCM tokens are retired. FCM acceptance is not proof of browser display or citizen receipt.

## App shell preservation

Keep the accepted Ministry shell, navigation, language controls, visual identity and PWA installation behavior. The shell cache is versioned independently. Private account and Briefcase data are not included in shared public caches.

## Verification boundary

Automated source checks and CI do not prove real device behavior. Report automated checks, CI/build, deployment, browser rendering and physical-device offline/push tests separately. Firebase Admin credentials and `NEXT_PUBLIC_FIREBASE_VAPID_KEY` must be configured for push delivery. The owner performs final product QA.
