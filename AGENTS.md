# Ministry OS — binding product-owner execution rules

These Ministry OS rules take precedence over inherited portfolio/Iteration 13 instructions wherever they conflict. Ministry OS is the product being built; the product owner controls scope and sequence. Work one layer at a time, preserve existing accepted behavior, and do not introduce unrelated changes.

## Product presentation and operating standard

- The Ministry OS citizen and staff experience is to look and feel like the Ministry's institutional service system: official in presentation, clear, useful, polished and mobile-friendly.
- Do not add front-end prototype labels, "awaiting approval" banners, disclaimers or other caveat-led presentation to citizen-facing pages. Preserve the existing explicit **DEMO ACCESS** state inside the staff Briefcase gate; it identifies that access mode and is not a public-facing prototype disclaimer.
- Preserve the current working citizen enquiry submissions, Citizen Account, Ministry Briefcase and its existing demo access, Firebase data paths, CRUD, service catalogue and PWA behavior unless the current task explicitly scopes a change.
- Use the actual current implementation and repository state as evidence. Do not describe functionality as live/connected if it has not been verified; do not treat documentation as proof of runtime behavior.
- The exact accepted recovery point is commit `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7` on `golden/ministry-os-2026-12-27`. Keep that branch unchanged. GitHub reports `protected: false` for this branch as of 28 December 2026; do not claim settings-level branch protection is enabled. Preserve it unchanged; repository-owner settings protection is a separate operation.

## Current owner-directed scope

The product owner has explicitly narrowed the active work to these deliverables. Do not add unrelated roadmap items, research tracks, presentation work or redesign tasks to the active documentation or implementation.

1. **Ministry service fees:** research and seed verified Botswana government fees into the existing service catalogue. Citizen-facing service details and staff Briefcase records must use the same fee schedule, including fee type, amount, conditions, effective dates and source references. Never guess a fee.
2. **Offline Citizen Account:** preserve the approved app shell and make citizen account journeys useful offline, with identity-scoped local data, clear queued-versus-submitted states and safe reconnect recovery.
3. **Offline Ministry Briefcase:** provide an identity-safe offline staff experience for the required operational work. Never present a local queued change as a server-saved Ministry record; preserve auditability and prevent cross-account or cross-role access.
4. **Citizen notifications:** citizens must be able to opt in/out on their own devices and receive deduplicated, relevant updates when authorised staff change enquiry status or save a response. Use trusted server-side sending, safe token lifecycle handling and honest send/display states.
5. **Approved Ministry app shell:** preserve the accepted Ministry shell, navigation, visual language and PWA identity while implementing the above. Do not replace it with a new prototype or unrelated redesign.

Work only on these deliverables. Push requested changes directly to `main`, preserve the exact golden recovery branch unchanged, and report source checks, CI/build, deployment and real-device QA separately. The owner performs final product QA.

## Recovery/change process

- Before a substantial change, inspect the current `main` commit, exact golden recovery branch, relevant source and project instructions.
- Keep diffs tightly scoped to the active layer. Never reset or wholesale overwrite `main` to recover from a regression.
- Push scoped changes to `main` as requested and verify the resulting SHA and available CI. Report build/CI, deployment and rendered/browser/device QA separately and honestly.
- Offline PWA comparison is required after the ordered work reaches the relevant point: inspect Ministry OS and `gatshaayanda/purepress` implementations directly, including worker/cache logic, offline paths, identity handling, submission queue, duplicate protection and reconnect recovery. Do not infer parity from prose alone.

---



# Ministry OS — December 2026 direction and product-owner handoff

This section is the current strategic and product direction. It supplements the existing Ministry-specific security, data, service and workflow contracts below; it does not authorise replacing official government systems or claiming unverified functionality.

## Strategic approach: improve real service outcomes, not build another disconnected portal

- Treat Ministry OS as an independently developed Ministry-specific service and operational software initiative intended to demonstrate how citizen access and the work behind public services could be improved.
- The opportunity is not to compete with or claim to replace 1Gov/1Gov1Citizen. Investigate where a Ministry-level experience and operational layer could complement national platforms, existing government infrastructure and authorised systems.
- Research actual citizen and staff journeys, public evidence of platform performance/adoption, operational bottlenecks and Ministry priorities before proposing features. Separate documented evidence, first-hand observations from the product owner's engagement, hypotheses and proposed solutions.
- Design public access around service discovery first: citizens should be able to browse/search services, understand eligibility, requirements, steps, office/contact information and preparation guidance without first registering or signing in. Ask for authentication only when a particular action needs an identified, returning or protected user.
- Prioritise the full service journey, not just an online form: discover → understand/prepare → enquire or apply through the authorised channel → receive acknowledgement/reference → track only where an authoritative integration exists → receive an update → know where/how to attend or collect. Never fabricate application status, appointment confirmation, queue position, processing time or collection readiness.
- Treat queues as one visible symptom, not the entire problem. Consider unnecessary visits, incomplete applications, unclear requirements, staff capacity, equipment downtime, inter-department handoffs, processing backlogs, notification failures, travel distance and collection logistics.
- Mobile-first is mandatory, not mobile-only. Design for low-data connections, modest devices, accessible typography and touch controls, desktop staff workflows, assisted access at service centres, and useful public guidance that can be cached/offline. Clearly distinguish offline access from online submission and confirmed server persistence.
- The product should demonstrate practical improvement through credible, measurable pilot outcomes (for example: fewer avoidable visits, more complete enquiries, shorter reception handling, improved notification/collection communication, reduced repeat enquiries). Do not invent baseline figures or promise reductions before a measured pilot.
- Treat integration as a governed capability. Discover existing government platforms, identity systems, databases, hosting and data-exchange arrangements. Do not duplicate authoritative records or create shadow identity databases. Any integration requires the relevant system owner, DIT/security review, approved interfaces, data-sharing authority and test evidence.
- Keep the product-owner's real-world engagement as context, not as institutional endorsement: the Ministry interaction, observed Omang queues, direction to submit a presentation request and invitation/encouragement to present may inform the opportunity narrative. Do not imply approval, procurement commitment or endorsement.

## Evidence and research discipline for future agents

- Before product or proposal decisions, refresh public research on 1Gov1Citizen, Ministry digitalisation, Omang operations, national Digital Identity, government hosting/data-centre programmes, procurement and relevant legal/security requirements.
- A government announcement, budget allocation, procurement, pilot, service count, launch or vendor case study is not proof of successful citizen outcomes. Record separately: announced, procured, developed, integration-tested, deployed, operational, adopted and independently measured.
- Do not infer vendor fees, contract values, performance, fault or accountability without a reliable source. Distinguish an independent assessment from official government statements, press reporting, app-store reviews and first-hand observation.
- For every material finding, record source, publication date, what it actually establishes, limitations and implications for Ministry OS. Prefer primary government documents, official reports and independently documented technical assessments. Verify current dates and status rather than recycling stale summaries.
- Known research leads to retain and re-check (not permanent assumptions): ADM Interactive's 2 December 2025 1Gov assessment; 2026/27 budget statements about 1Gov1Citizen service integration; Ministry statements about Biometric Omang and digitalisation; public reporting on Omang production backlog, staffing/equipment, delays and uncollected cards; Delta Digital Data Centre migration announcements. Revalidate each before external presentation.
- The product owner has reported that the 1Gov website's initial journey prompts login/registration before service discovery and has concerns about its HTTPS/security presentation and public reception. Treat these as first-hand observations/research questions until independently reproduced and documented. Do not repeat an unverified TLS claim as fact.
- Do not frame the Ministry as technologically incapable or disparage existing suppliers. Position the work constructively: identify user and operational gaps, demonstrate an alternative, invite technical evaluation and explore how it could complement or improve the existing environment.

## Product direction: current functional and experience benchmark

- Ministry OS remains the target product and source of truth for Ministry requirements. The latest Prospec main branch is the current reference for the maturity of the Iteration 13-derived application experience and implementation quality, not a theme to copy wholesale.
- Reference inspected: gatshaayanda/prospec main, latest inspected commit 853e7c3303b3c46e6cd70f8d2c681d4b0a8dc827 (5 December 2026). Its AGENTS.md, DESIGN.md, START-HERE.md, PWA installation lock, change-safety rules, verification scripts, Account and Briefcase implementation should be inspected before substantial Ministry UI work.
- Carry across the proven functional standard: clear information hierarchy; responsive/mobile-first composition; readable high-contrast typography; well-labelled touch controls; accessible focus/semantic states; compact but complete task journeys; meaningful loading/progress/success/failure feedback; honest pending/synced/offline states; usable media presentation; consistent customer/citizen and staff/admin state; restrained overlays; clear navigation and footer; polished empty/error/loading states.
- Do not copy Prospec's Character/Loud branding, teal/charcoal palette, retail catalogue language, divisions, prices, finance or business workflows. Ministry remains Botswana Civic Modernism / Quiet public-service editorial, with Data reserved for staff operations. Use Ministry blue/navy/neutral tokens and approved government identity only.
- The Ministry public journey must not feel like an unmodified Iteration 13 business storefront/demo. Remove inherited business terminology, demo-first interstitials and generic starter composition where they conflict with public-service discovery. Keep the existing Ministry service taxonomy, public-first access, citizen account and Ministry Briefcase architecture.
- Review the whole experience across public Ministry, Citizen Account and Ministry Briefcase, not just the landing page. For each screen document its audience, task, primary action, required information, states, recovery path, accessibility and acceptance evidence.
- Use actual service information and credible illustrative assets. Clearly label sample/simulated records. No invented government seals, endorsements, fees, service guarantees or official status.
- Do not add decorative complexity at the expense of scanability, speed, low-data use or clarity. No microtext, low-contrast helper copy, fake telemetry, decorative progress that does not represent actual work, or overlays that obscure content/actions.

## PWA installation — confirmed source gaps requiring a focused repair

The current Ministry main source was inspected against Prospec main. Do not assume the current install failure is merely browser eligibility; source-level drift exists and must be corrected and verified.

Findings from the inspected Ministry source:
- src/app/install-card.css currently positions .i13-install-card as a normal relative-flow card (position:relative; left/right/bottom:auto; margin above content), not the protected compact bottom-fixed install card. The existing identity verifier expects the bottom-fixed placement.
- src/app/pwa-register.tsx contains inherited The Plug order-notification retry code and plug-pending-order-notification-* local-storage keys. This is unrelated to Ministry OS and must be removed from the Ministry PWA controller without disturbing its legitimate Firebase citizen functionality.
- The controller still contains Iteration 13 install dismissal key/labels and embedded-browser copy (including “OPEN ITERATION 13 IN YOUR BROWSER”). Replace inherited visible identity with Ministry-specific language and use a Ministry-specific storage namespace.
- src/app/manifest.ts and public/manifest.webmanifest still declare “Iteration 13 | Service Studio” / “Iteration 13” and reference iteration13-icon assets. src/app/layout.tsx still uses applicationName and Apple web-app title “Iteration 13” and Iteration 13 icon references. This is a clear inherited identity mismatch and must be corrected together with verified Ministry icon assets and all metadata/manifest/service-worker references.
- The Ministry install CSS and visible card must follow the protected compact, dismissible, bottom-fixed pattern: bottom edge on mobile with safe-area accommodation; right-aligned compact card on desktop; collapse/dismiss controls as approved; never obscure primary citizen actions.
- Preserve the one authoritative early beforeinstallprompt capture in layout, retained native event and direct user-click prompt lifecycle, iOS Safari Share → Add to Home Screen guidance, installed/standalone detection, embedded-browser handling where required, service-worker update lifecycle and user-controlled refresh.
- Keep Ministry-specific service-worker cache namespaces (ministry-os-shell-* and ministry-os-media-*). Do not copy Prospec cache names or its business-specific data paths. Update cache version when offline-critical shell/identity assets change.
- Inspect both manifest representations, metadata, icon files and URLs, service worker APP_SHELL, install controller, CSS, verifier and deployed service-worker behavior as one coherent path. Check that required / and /offline precache plus discovered Next JS/CSS succeeds; optional artwork must not block worker installation.
- The controller must not display a dead Install button. Android/desktop Chromium should display the branded action only when a retained native beforeinstallprompt event is available. iOS Safari gets the correct manual Add to Home Screen guidance. Respect embedded browsers and do not falsely promise a native prompt.
- If the user sees an old screen after a fix, compare the live deployment commit with GitHub main, inspect active worker/cache version and update behavior, and test a clean browser profile. Do not randomly rewrite the state machine or add a competing install prompt.
- Required verification after repair: npm run verify:identity; npm run verify:offline; npm run verify:typography; npm run lint; npx tsc --noEmit; npm run build. Inspect served /manifest.webmanifest, icon URLs, /sw.js and required app-shell responses. Then test Android Chrome, desktop Chromium and iOS Safari separately where devices are available. Report source/build/deployment/device QA separately; never claim physical-device success without testing.

## Presentation / letter research notes — retain for later drafting

When the product owner asks to prepare the Director's letter or presentation request, use these notes as research context, not as a pre-approved final proposal:
- Intended recipient: The Director, Department of Civil and National Registration, Ministry of Labour and Home Affairs, Private Bag 00240, Gaborone, Botswana. Reconfirm the official designation and address before dispatch.
- Purpose: request a meeting with the Director and senior management to demonstrate Ministry OS and Admin Hub Global's technical/product development capabilities.
- The product owner's first-hand context: engagement with Ministry personnel; they highlighted long Omang queues and indicated that the Ministry needs help; the product owner was directed/encouraged to submit a request to present. Do not embellish the conversation or name officials unless supplied.
- The demonstration should show the current working development honestly, identify implemented versus in-progress versus proposed functionality, and use fictional/sample citizen data. It is not a production-ready or government-approved system.
- The opportunity to explore after the demonstration may include a paid discovery/pilot, scoped software development and implementation, ongoing support/maintenance, or an appropriate employment/technical appointment. Do not prematurely select a commercial model or imply procurement approval.
- Explain that Admin Hub Global can develop and maintain application software while government-approved authorities determine hosting, data residency, identity assurance, security controls, integration, procurement and operational ownership. Do not propose placing national identity data on independently controlled infrastructure.
- Include a company profile describing the actual Botswana-based digital product/software practice and founder's real capabilities. Do not inflate company size, client references, registrations, certifications, delivery history or completed production deployments. Verify every named portfolio example against its repository and current state.
- The presentation narrative should start from citizen and staff problems, demonstrate a public-first mobile experience and operational workflow, then explain architecture/security/hosting boundaries and invite technical feedback. Games/interactive engagement are optional future capabilities, not the lead of an Omang/service-delivery presentation.
- Useful research topics to refresh before drafting: 1Gov1Citizen assessment and subsequent remediation; current national e-service integration/deployment status; Omang application, production, notification and collection process; digital identity programme; Delta Digital Data Centre and DIT role; applicable Botswana data-protection, cybersecurity, procurement and government ICT requirements.


## Ministry OS — citizen-first public experience vision (21 December 2026)

This is the product-owner-approved experience model for the public Ministry entry point. It extends the Botswana Civic Editorial direction above and must be carried into future design, implementation, research and presentation work.

### The intended first impression
- A person receives a Ministry link (including through WhatsApp), taps it and immediately understands what the Ministry can help with and where to go next.
- The experience should feel like entering a well-organised public service centre from an ordinary phone: clear, calm, trustworthy, understandable without a guide and useful before sign-in.
- The citizen should not need to know departmental names, administrative structures, service codes or government terminology. The interface should help them recognise their own need.
- The governing principle: technology should make the Ministry easier to understand, not make ordinary people work harder to understand the technology.

### Public journey and page architecture
1. Ministry masthead and clear institutional identity.
2. Question-led Botswana Civic Editorial hero: “What do you need help with?”, concise plain-language explanation and prominent everyday-language service search.
3. A distinct, scannable common-task layer immediately after the hero. Shortcuts should describe real-life needs (for example, “I need an Omang or identity document”, “I need a passport or permit”, “I have a problem at work”, “I don’t know where to start”) and select/filter the real service directory. They must not lead to disconnected mock screens.
4. A separate, restrained employment-information band that helps people find jobseeker, employer, vacancy, internship and employment-programme information. It must support—not compete with—the main service-discovery journey, and must not invent live vacancies or imply an unverified job board.
5. The real searchable and filterable Ministry service directory. Preserve service records, category mappings, enquiry-start and recovery/no-results states. Category descriptions and labels must be understandable to ordinary people, not merely mirror internal department names.
6. An institutional footer with useful official context and navigation. Avoid duplicate navigation, invented metrics and a second hero.

### Citizen-facing category model
- Categories are doors into services, not an organisational chart. Explain each in everyday language and show what kinds of tasks are inside.
- Use recognition over recall: people should be able to choose by describing what happened or what they want to do, even when they do not know the official service name.
- Search should accept ordinary phrases and common descriptions, map to actual service IDs and provide understandable feedback and no-results recovery.
- Example need language includes lost/renewed Omang, birth/death/marriage registration, passports and permits, citizenship, finding work, employer support, unpaid wages and workplace problems, societies/organisations, libraries/archives and general assistance. Validate every destination against the actual Ministry catalogue before presenting it as an available service.
- Selecting a task/category must filter the actual directory and preserve the route to service guidance or enquiry. Never replace the catalogue with static sample cards.

### Visual and interaction character
- Maintain Botswana Civic Editorial / Botswana Civic Modernism: warm paper, institutional navy/ink, Ministry blue, confident editorial serif display typography paired with readable sans-serif UI, purposeful composition, restrained borders and depth.
- The hero needs atmosphere and a distinctive visual anchor. Use carefully designed abstract civic geometry/illustration when approved authentic Botswana civic photography is unavailable. Do not use generic stock, fabricated government buildings, fake seals, coat of arms, flags, endorsements or documentary scenes presented as real.
- Make the search and main citizen action immediately discoverable at common mobile widths. Do not bury the search beneath a tall decorative image.
- Keep clear hierarchy, accessible contrast and touch targets, visible focus, semantic labels, keyboard support, reduced-motion support and restrained 150–220ms interaction transitions. No autoplay, animated intro, parallax, scroll-jacking or motion that impedes use.
- Mobile-first, low-data and modest-device use are mandatory; desktop remains important for staff and assisted access.

### Whole-system proposition
Ministry OS is one connected concept with distinct experiences and permissions:
- Citizen experience: discover services, understand eligibility/requirements/steps, prepare, use an authorised enquiry/application route and receive acknowledgement where implemented.
- Staff experience (Ministry Briefcase): organise incoming work, coordinate tasks/referrals, record updates and manage operational responsibilities with appropriate staff authentication and authorisation.
- Management experience: see real operational activity, workload, bottlenecks and performance using authorised, trustworthy data.
These are connected by a shared operating foundation, not exposed as one undifferentiated interface. Citizens must not see internal staff information. Management must not see fabricated telemetry. Never claim a status, integration, acknowledgement, tracking capability or government approval unless implemented and verified.

### Service journey and trust boundaries
- Design the journey as discover → understand → prepare → act through an authorised channel → receive acknowledgement/reference where supported → track only with an authoritative integration → receive an update → know where/how to attend or collect.
- Public browsing and service guidance must not require sign-in. Request identity only for a specific protected or identified action.
- Be explicit about what is guidance, what is an enquiry, what is an official application and what is actually submitted or synchronised. An offline queued request is not a Ministry-submitted request until cloud persistence is confirmed.
- Ministry OS is intended to complement national platforms and existing government systems, not replace 1Gov/1Gov1Citizen or authoritative records. Integration, hosting, identity assurance, data exchange and operational ownership require approval by the relevant government authorities.
- Never imply Ministry endorsement, procurement, production readiness or measured service improvements without evidence.

### Future implementation and QA rules
- Future agents must read this section together with the existing 17 December Botswana Civic Editorial brief and the Ministry delivery/security/PWA contracts before editing.
- Implement the complete documented public journey rather than repeatedly polishing isolated search labels or shortcut buttons and calling that a UX transformation.
- Keep the public landing implementation scoped. Do not modify Citizen Account, Briefcase, Firebase/security, service-worker/PWA or shared Iteration 13 foundations unless explicitly requested and separately scoped.
- Preserve real service data and the existing service enquiry path. Verify every shortcut filters the correct real service records.
- Test actual browser rendering at 320–390px, 390–430px, tablet and desktop. Check search visibility, hierarchy, wrapping, tap targets, focus, contrast, reduced motion, category filtering, no-results recovery and enquiry-start.
- Report source checks, CI/build, deployed rendering and physical-device QA separately. Never claim visual/device QA without actually performing it.

# Ministry OS — current delivery contract (updated 23 November 2026)

This section supersedes older setup, storefront, and browser-local prototype assumptions further down this file. The project is Admin Hub × the actual Ministry of Labour and Home Affairs at Main Mall, Gaborone.

## Current architecture truth
- Firebase project min-of-labour-home-affairs is configured in src/lib/firebase/client.ts; Auth, Firestore and persistent multi-tab Firestore local cache are initialized. firestore.rules defines permitted client access.
- Citizen request creation is wired to Firebase Auth anonymous guest sessions and Firestore citizens/{uid} + serviceRequests/{requestId}. Guest auth is not legal identity verification and is browser/device bound; it does not provide cross-device account recovery.
- The citizen request outbox stores offline submissions locally and retries when connectivity returns. A successful Firestore write is cloud-persisted; an offline queued request is not yet cloud-persisted. Never label a queued item as submitted to Ministry staff until sync succeeds.
- Citizen request submission must commit the local request/outbox synchronously, return the citizen to the Account immediately, and synchronise in the background. Never await a network-bound Firestore acknowledgement before allowing the citizen journey to continue. Serialize outbox sync attempts and keep the request queued until Firestore confirms it.
- Citizen request fields must match firestore.rules: citizenId, serviceId, serviceName, fullName, email, phone, message, preferredLanguage, status, createdAt, updatedAt, channel. Creation status is submitted; never send extra fields unless rules are deliberately revised and tested.
- Citizen profile fields must match rules: uid, displayName, email, phone, preferredLanguage, createdAt, updatedAt. Use en or tn. Keep records private and query only the authenticated citizen's own requests.
- The current citizen request flow persists a cloud request when online, queues a local outbox item offline, and hydrates the authenticated guest's request history when online. Existing messages, attachments, receipts, queue management, staff tasks and other inherited workspace data are not automatically cloud-backed just because Firebase is configured.
- The owner Briefcase currently includes a browser-side demonstration access gate. It is not staff authentication and MUST NOT be used to read or write protected Firestore collections. Staff operations require Firebase authentication plus an out-of-band provisioned admins/{uid} role (owner, admin, or staff) enforced by Firestore rules. Never bypass this with a UI password or anonymous auth.
- If anonymous auth is disabled in Firebase Console, citizen cloud requests cannot authenticate; retain local outbox behavior and report the exact provider requirement rather than weakening rules.
- Firestore offline cache helps previously authenticated devices and cached reads. It does not guarantee first-time offline authentication, uncached data, attachment upload, or remote writes while disconnected.

## Citizen experience / Luvie's Foods interaction reference
- Follow Luvie's compact, polished sequence: discover service → select one or more services → review selection → provide contact details and a clear enquiry → submit → land in Citizen Account with request status and next steps.
- Translate the interaction pattern, not the restaurant/menu/payment domain. Ministry requests are enquiries/assistance requests; no checkout, invented government fees, or payment step.
- Phone number and appointment date are optional preferences. Email, name and a useful enquiry are required in the current flow. Any appointment is unconfirmed until authorised Ministry staff confirm it.
- Clearly state that Ministry OS does not issue or approve Omang, passports, permits, certificates, citizenship or employment outcomes. The guest account is not identity proofing.
- Request status semantics remain distinct: received/submitted, triaged, referred, assigned, in progress, awaiting citizen, completed, closed/withdrawn. Completion means Admin Hub assistance completed, not government approval.
- Account copy should say Citizen Account, Ministry services, enquiry, request, update and referral—not customer, store order, product or business.

## Visual and PWA rules
- Visual genre: Botswana Civic Modernism / Quiet public-service editorial, with Data reserved for Briefcase operations. Use Luvie's Foods for calm surface hierarchy, typography, responsive forms and compact request flow. Never copy its food branding, red palette or retail language.
- Maintain readable body/control text (normally 14px+), supporting metadata 12px+, strong contrast, visible keyboard focus, semantic headings/statuses, touch-sized controls and mobile-first natural wrapping.
- Ministry CSS must remain scoped to Ministry surfaces. Do not make unrelated changes to shared Iteration 13 foundation components.
- Preserve the protected Iteration 13 install flow: native beforeinstallprompt capture and prompt directly from the user action, compact dismissible install card, iOS Safari guidance, embedded-browser gate, service-worker update behavior and offline app-shell caching. Do not replace or delay this flow.
- Keep the verified PWA app name/icon/applicationName contract unchanged unless the identity verifier, actual icon assets, install card and all manifest references are deliberately updated together. Ministry SEO/OpenGraph/Twitter descriptions and app shortcut descriptions should be Ministry-specific.
- Preserve the Game Corner and racing game. Offline games must be tested after installation/cache warm-up, not merely assumed available.

## QA requirements for every change
- Run npm run verify:identity, npm run verify:offline, npm run verify:typography, npx tsc --noEmit, and npm run build when tooling is available.
- Test citizen request submission online and verify both citizens/{uid} and serviceRequests/{id} in the Ministry Firebase project; test own-request reload and privacy against another guest.
- Test offline request queue, app close/reopen, reconnection and exactly-once sync. Test first install online then reopen offline; do not claim first-time offline login.
- Ministry's service worker must use the isolated `ministry-os-shell-*` and `ministry-os-media-*` cache namespaces; keep the public connectivity indicator on the exact active shell version. On activation, remove obsolete Ministry and inherited Iteration 13 caches without touching unrelated browser data.
- Keep the Iteration 13 offline hardening pattern: require successful `/` and `/offline` precache plus discovered Next.js JS/CSS before install; optional assets/media must never block installation; network-first safe public HTML; cache-first versioned static assets; private routes/API network-only; size-bounded approved image caching; user-approved worker updates; retry local citizen/media queues when connectivity returns.
- `npm run verify:offline` is Ministry-specific. Keep its assertions aligned to this repository's actual public service journey, Citizen Account, Firebase request outbox, IndexedDB media queue and protected PWA install identity. Do not copy Iteration 13 storefront-only assertions into this repository.
- Test Android Chrome install prompt, iOS Safari guidance, embedded-browser gate, app update prompt, and installed app icon/manifest. Do not claim any QA step that was not actually performed.
- Keep all unfinished cloud workflows explicitly labelled. Never imply that the staff Briefcase has cloud persistence until role-protected reads/writes are implemented and tested.

---
# Ministry OS — project-specific operating contract
This section takes precedence over generic storefront assumptions below. This repository is Admin Hub × Ministry of Labour and Home Affairs, Botswana: a Ministry-wide Government Service Operating System for the actual Ministry at Main Mall, Gaborone. It is a working product, not a disposable storefront prototype.

## Three connected experiences
1. Public Ministry: service discovery, search, plain-language guidance, approved announcements, help and enquiry entry.
2. Citizen Account: citizen profile, saved services, enquiries/requests, appointment preferences, notifications, updates and history.
3. Ministry Briefcase: unified staff/management workspace for reception, walk-in queue, triage, referrals, officer work, request progression, service catalogue, content approval/publishing, permissions, audit and reporting. The Government Service Information Hub is an internal Briefcase capability, not a prominent public destination.
Connect discovery → guidance → enquiry/assistance → reception/queue or appointment → referral → officer progress → citizen updates → management visibility. Keep identity, catalogue, status truth and feedback consistent across all three surfaces.

## Ministry service taxonomy — seed and maintain
- Identity & Civil Registration: Omang/national identity; birth registration/certificates; marriage registration/certificates; death registration/certificates; civil-record corrections and enquiries.
- Immigration & Citizenship: passports; work permits; residence permits; citizenship matters; immigration and border-control information/referrals.
- Employment Services: jobseeker support/registration; employer services; jobs, internships and employment opportunities; employment programme guidance.
- Labour & Workplace: labour disputes/complaints; conciliation/referral guidance; workers’ rights and conditions; workplace inspections; occupational health and safety; productivity and workplace development.
- Public Information & Assistance: general Ministry assistance, service navigation, announcements, public notices and appointment/enquiry support.
Use BWP as currency context only. A zero catalogue amount means no fee is being quoted; never invent official government fees. A Ministry OS request status is not an authoritative passport, Omang, permit or government application status.

## Real-world, legal and security boundaries
- The institution is the Ministry at Main Mall, Gaborone; Main Mall is not a separate service centre.
- Ministry OS complements 1Gov and authorised government systems; it does not replace them. Do not claim API integrations, authoritative records, live case status, payment collection or government publishing access without approved integration and evidence.
- Use fictional/sample records in demonstrations. Clearly identify simulations. Do not imply this system issues, renews or approves Omang, passports, permits, citizenship, civil certificates or employment outcomes.
- Google sign-in is account authentication, not legal identity verification. Identity proofing requires a Ministry-approved process.
- Government information follows central authoring/review/approval/publish controls. Do not overwrite 1Gov or official sources without explicit authorisation/API.
- Apply privacy, least privilege, retention and auditability. Citizen records are never public.
- Roles: public visitor, signed-in citizen, reception/front-desk staff, service officer, supervisor/manager and system owner/admin. Staff privileges require trusted server-enforced roles/claims or secured admins/{uid} records; a one-word UI password or Google sign-in alone must never grant Firestore privileges.
- Workflow states distinguish received, triaged, referred, assigned, in progress, awaiting citizen, completed and closed/withdrawn. Completed means Admin Hub assistance is complete, not government approval. Appointment requests are preferences until authorised staff confirm them. Never fabricate queue position or ETA.
- Publishing lifecycle: draft → review → approved → published → archived/withdrawn, with role checks and audit events.

## Technical/data contract
- Firebase project: min-of-labour-home-affairs. The supplied web config is public client configuration; never commit service-account private keys or Admin credentials.
- Firebase Auth + Firestore are the intended persistent system of record. Firestore rules are in firestore.rules; keep rules, schema, indexes and application reads/writes aligned. Do not claim cloud persistence until each journey is wired and tested. Label browser-local fallback honestly.
- UploadThing is the media path. Do not add Firebase Storage rules or rely on idb-media references across deployments. Placeholder media is acceptable until approved uploads are supplied.
- Botswana low-data/offline is first-class: lightweight pages, compressed media, clear offline/sync states, cached public guidance and downloadable checklists. Do not promise uncached workflows/cloud writes offline. 25GB is a planning benchmark, not unlimited capacity.
- Preserve the Iteration 13 PWA installation lock, beforeinstallprompt behavior, iOS guidance, embedded-browser handling, service worker and offline caching.

## Language and visual direction
- Carry English ↔ Setswana translation using the reusable approach in gatshaayanda/the-plug and gatshaayanda/luvies-foods. Centralise strings; official/legal terminology needs review before publication. Never silently machine-translate authoritative legal instructions.
- Iteration 13 remains the functional foundation. John the Stylist, The Plug and Luvie’s Foods are visual/interaction references only, not architecture sources.
- Ministry genre: trusted public-service editorial—clear, calm, accessible, contemporary, compact and mobile-first; not a loud retail storefront or generic dark agency site.
- Palette: primary blue #2458e8, deep navy #202b3c, plus neutral surfaces/text/status tokens. Maintain WCAG AA contrast, readable typography, focus states, semantic status labels and touch targets. No fake official crests/seals or unsupported endorsement claims.

## Protected features and change discipline
- Preserve the existing racing game and Game Corner. They are deliberate Botswana/offline engagement features. Future space, racing and shooting games must be genuinely playable offline after caching/install verification and remain separate from essential government journeys.
- Backpack is a complementary Admin Hub asset still under development; do not force it into Ministry OS.
- Preserve existing account, request, receipt, admin, queue, PWA and offline flows. Do not delete unrelated foundation behavior.
- Read START-HERE.md and relevant Iteration 13 standards: VISUAL-DIRECTION-STANDARD, OBJECTIVE-TO-SYSTEM-DESIGN-STANDARD, DESIGN-INTELLIGENCE-AND-EXPERIENCE-QUALITY-STANDARD, CHANGE-SAFETY-STANDARD, OPERATIONAL-TRANSPARENCY-STANDARD and PWA-INSTALLATION-LOCK.
- Current objective: Make Ministry services navigable. Map screen changes to citizen/staff needs, capabilities and acceptance checks. Inspect full diffs, run repository checks and report actual results. Push requested completed work to main; push is not proof of build, QA, deployment, Firebase rules publication or production readiness.

## Current implementation truth and next work
- First-run catalogue is loaded through the Iteration 13 shared-example mechanism; it is a starting catalogue, not an official verified Ministry service directory until content is reviewed and approved.
- Firebase client configuration is set for the Ministry Firebase web app. Firestore rules are committed but publishing rules and wiring every request/queue/referral/officer/publishing journey to Firestore are separate tasks.
- Seeded entries are guidance/enquiry support only; amounts are zero/unquoted. Media is placeholder until approved content is uploaded through UploadThing.
- Next priorities: finish visual system across Public Ministry → Citizen Account → Ministry Briefcase; wire secure Auth/Firestore persistence end-to-end; implement approval/audit/role workflows; add reviewed Setswana translations; validate offline and game caching; add Ministry-approved content/integrations only when authorised.

---

# Iteration 13 — Business Operating System (B.O.S.) Foundation Contract

## Fast handoff for future implementation chats
- **Golden baseline:** [GOLDEN-BASELINE.md](./GOLDEN-BASELINE.md) records protected behavior, recovery policy and new-project adaptation steps. Do not casually move or develop on the golden reference branch.
- **Installation lock:** [docs/PWA-INSTALLATION-LOCK.md](./docs/PWA-INSTALLATION-LOCK.md) is mandatory before any PWA/install change and must be carried into every clone. Installation behavior is frozen during routine identity, styling and feature work.
- **Foundation role:** Iteration13 is the maintained Business Operating System foundation. Use it for business client editions whose core model is Storefront + Customer Account + Owner Briefcase/Admin. Iteration14 is the paired Personal OS foundation for Backpack-style creator/personal experiences. The two-foundation selection contract below governs all new projects.
- **Style references:** Other repositories may inform genre-specific presentation, landing-page composition, motion, transitions, engagement interactions and toasts only. They are not alternative architecture or workflow sources.
- **Mandatory first read:** [START-HERE.md](./START-HERE.md). Every new implementation or QA chat must start there and follow its reading order; never ask the product owner which docs to inspect.
- **Documentation map:** [docs/README.md](./docs/README.md) explains which document owns each policy and which task-specific files to read. Do not make the user repeat repository rules already documented there.
- **Mandatory change discipline:** [docs/CHANGE-SAFETY-STANDARD.md](./docs/CHANGE-SAFETY-STANDARD.md) governs every change. A request to fix one thing is not permission to break adjacent working behavior. Diagnose the first proven cause, make the smallest change, review the full diff and verify both the fix and neighboring behavior.
- **Visual direction (mandatory):** read [docs/VISUAL-DIRECTION-STANDARD.md](./docs/VISUAL-DIRECTION-STANDARD.md) AND open `docs/assets/washride-home-reference.jpeg` before planning, implementing or reviewing any visual/page design. The image is the canonical persistent reference; do not ask the product owner to re-upload it or rely on prose summaries. Apply its composition, hierarchy and finish—not its car-wash branding or literal styling—to the target product.
- **Operational transparency (mandatory):** read [docs/OPERATIONAL-TRANSPARENCY-STANDARD.md](./docs/OPERATIONAL-TRANSPARENCY-STANDARD.md) before implementing or reviewing meaningful loading, search, booking, order, enquiry, upload, payment, messaging, account, admin, background-job or handover workflows. Show genuine activity and outcomes; never fake progress or expose sensitive internals.
- Read START-HERE, FOUNDATION-BLUEPRINT.md, README.md and the relevant SOPs for their actual technical guidance. Historical CLONING/portfolio documents may contain older source-selection defaults; the two-foundation contract in this AGENTS.md takes precedence.
- Read CHAT-WIDGET-RESEARCH.md before adding a chat helper. The current deterministic adaptation lives in src/app/ServiceGuide.tsx; that file separates the Sparkle Legacy reference from research-backed recommendations.
- Before claiming a fix is complete, run the repository's available checks, inspect their actual output, and verify the exact commit/deployment state. A GitHub edit or merge alone is not a build verification. Never weaken or remove install regression checks to make a build pass.
- README is the customer/admin demo walkthrough. Do not assume an earlier conversation summary is newer than the repository.
## Purpose
Iteration13 is the maintained Business Operating System (B.O.S.) foundation and working prototype. It provides the reusable business architecture and operating patterns for a connected Storefront, Customer Account and Owner Briefcase/Admin, alongside supporting routes, APIs, PWA installation, offline behavior and reusable tools. New business client editions should clone this foundation into a verified empty destination, then apply the client's configuration, business rules and genre-appropriate visual direction. Existing demo catalogue/content is sample data, not a real client offering. Iteration14 is the separate BACKPACK Personal OS foundation.

## Two-foundation project selection and cloning contract

Iteration13 and Iteration14 are the maintained product foundations. New work must begin from the one that matches the product model:

- **Iteration13 — Business Operating System (B.O.S.):** business storefront, customer account and owner Briefcase/admin. This is the foundation for business websites, service businesses, food businesses, retail, bookings, orders and other customer-to-business operating journeys.
- **Iteration14 — BACKPACK Personal Operating System (P.O.S.):** personal/creator workspaces, channels, Spaces, publishing, participation and engagement. This is the foundation for Backpack-style personal, creator, media and community experiences.

Choose between these two by inspecting the brief, the current foundation AGENTS.md, golden baseline, routes, data model and existing workflows. Do not default to Africhiko, John the Stylist, The Plug or another portfolio project. Do not compare unrelated repositories as alternative architectures. If neither foundation can safely support the stated product, identify the precise gap and explain it before proposing a different source.

**Other projects are style and interaction references only.** They may be consulted for genre-appropriate landing-page composition, art direction, typography, photography treatment, animation, transitions, micro-interactions, engagement patterns and toast/feedback presentation. Reuse an idea only after checking that it improves the target experience. Do not copy their architecture, routes, data models, authentication, CRUD, business workflows, integrations or infrastructure. The two maintained foundations remain the source of working functionality.

**New-project sequence:** verify that the intended local destination and destination GitHub repository are empty; clone the selected foundation into that directory; connect the new remote; push the clean baseline to `main`; then apply the client's supplied configuration and implement the business/product-specific experience. Never overwrite a non-empty destination, force-push, or develop in the source foundation. Do not create extra source-selection detours.

**Existing-project sequence:** inspect the actual target repository and its AGENTS.md, then implement in place. Never reclone an established project merely to change foundations.

**Three connected Business OS surfaces:** for Iteration13 client editions, treat Storefront, Customer Account and Owner Briefcase/Admin as the three primary experience surfaces. They must share identity, design language, navigation logic, data truth and interaction feedback so the product feels like one coherent system. Supporting routes, components and APIs remain as needed; this is not a requirement to collapse the application into three files or delete working journeys. Give each surface a business-appropriate visual treatment without making them feel like unrelated products.

**Execution and configuration:** inspect GitHub, the local project, AGENTS.md, existing environment/configuration and available authorized integrations yourself. Do not ask the product owner to locate files, repeat supplied details, configure Firebase, or handle Vercel as a prerequisite. Use the existing project configuration and permissions where available; never invent credentials, expose secrets, copy another project's credentials, or bypass a documented security boundary. If a genuine access or security blocker remains after inspection, report the exact blocker and continue all independent work.

This contract supersedes older source-selection defaults in legacy cloning guides, portfolio handoffs and historical project notes. Their technical or historical guidance may still be useful where relevant, but they must not reintroduce a third default foundation or turn style references into architecture sources.


## Source of truth and workflow
- Product owner / final reviewer: the user. Implementation: ChatGPT.
- GitHub is the source of truth. Inspect the actual branch, latest commit, instructions, routes, data flows, protected files, service worker, install code and relevant tests before changing them. Keep inspection proportional and purposeful.
- New projects follow the two-foundation cloning contract above: empty local + empty remote, select Iteration13 or Iteration14, clone, connect remote, push clean baseline, then configure and implement.
- Existing projects follow: START → INSPECT TARGET AGENTS/STATE → IDENTIFY PROTECTED FLOWS → IMPLEMENT IN PLACE → VERIFY → CHECKPOINT.
- Unexpected result: STOP → inspect actual state → identify the first proven failure → fix its cause only → verify before proceeding.
- Preserve successful behavior. Prefer focused changes over rewrites. Do not introduce unrelated refactors, repeated inspections, unnecessary builds or speculative features.
- Use current official documentation and relevant product/UX research when it materially affects a technical, security, accessibility, interaction or design decision. Research should resolve a concrete question and lead to an implementation decision, not become a detour.
- Inspect existing Firebase and other integration configuration and use available authorized access. Do not ask the product owner to configure Firebase or Vercel, and do not block unrelated implementation on them. Respect each foundation's actual security/data contract; in particular, BACKPACK's browser-local model and explicit cloud-migration gate remain in force unless properly approved and implemented.
- Commit and push completed work to the supplied project's `main` when the task calls for implementation. Never force-push or rewrite history. A push is not proof of build, QA or deployment.
- Never claim a test, device check, offline write, integration, push or deployment passed without evidence.


## New-project documentation handoff

Every new client repository must receive a project-specific `AGENTS.md` before substantial implementation. It must describe the actual source lineage, product identity, architecture and data flows, customer/admin journeys, authentication and authorization boundaries, integrations, setup requirements, known limitations, protected features/files, PWA installation and chatbot locks, verification commands and the latest verified checkpoint. Carry forward only protections that exist in the selected source or are explicitly required by the product owner; do not falsely claim that a feature exists. Update the file when material decisions or verified behavior change. The client repo's own code and instructions then become its source of truth.

For any requested one-word staff/owner login, follow the mandatory **One-word staff/admin access** and **Owner entry affordance — briefcase only** sections in `docs/ADMIN-HUB-APP-FACTORY-SOP.md`. Before coding, inspect the target's existing env files, docs and login references; reuse the exact existing server-only one-word secret variable (for example `ADMIN_PASSWORD` when that is what the repository already uses). Never invent or rename it to a project-specific alternative, add a second secret variable, or create new Vercel setup requirements. If the correct existing variable cannot be proven from the repository, stop and ask instead of guessing. The public admin entry is one tappable 💼 briefcase symbol only—no visible Login/Admin text, label, arrow, logo block or duplicate entry point. A separate 🎒 BACKPACK / Personal OS link may sit beside it as the paired Iteration 14 destination; it is not an additional admin entry. One-word means one access-word field at the UI; preserve the selected source's proven auth/session implementation unless explicitly directed otherwise. Never invent email/username fields, token systems, provider dependencies or extra Firebase requirements.

## Business identity and restrained colour system (mandatory)

- Show the business identity setup form immediately when the **owner deliberately enters the setup workflow**; do not put a marketing/choice landing page or flagship promotion in front of owner setup. This owner-only setup must not intercept visitors: ordinary customer/visitor entry opens the Store directly. The Junk Park BW flagship example belongs in a separate examples/discovery area, not inside the identity form. Ask for a business name (real or fictional) and let the owner choose **one, two or three brand colours maximum**; one or two colours are complete choices, not incomplete states.
- Present this as one coupled identity: **Store · Account · Briefcase**. Show a live preview and update all three surfaces together immediately. Persist the identity using the target project's real persistence boundary; label browser-local demo persistence honestly.
- Use the headline **“Your business in your pocket.”** Example helper copy: “Example: Metsi Wellness. Use a real or fictional name. Your Store, Account and Briefcase rebrand together instantly.”
- In the owner workspace use the clear identity marker **“ADMIN HUB / PRIVATE BRIEFCASE”**, the same “Your business in your pocket” proposition, and a context-aware greeting based on the owner's local time. Follow it with a compact operational summary such as “Owner operations · customer requests · money”. Do not let a greeting displace urgent work or create fake activity.
- The brand palette is capped at three intentional hues: primary, secondary and optional highlight. Neutral text, backgrounds, borders and semantic status colours are system tokens, not extra brand accents. Avoid rainbow status systems; status must also have a label/icon/shape.
- Keep readable foreground/surface pairs independent from brand choices. Automatically derive or choose foregrounds and surface tints, and test every rendered text/control pairing. Normal text needs WCAG AA 4.5:1; qualifying large text 3:1. If a brand colour cannot safely carry text, use it as a decorative/accent surface with a compliant neutral foreground instead.
- Apply the selected identity consistently to the public Store, customer Account, owner Briefcase, receipts and previews. Never let each area drift into its own unrelated palette.
- This is a portfolio-wide default for all future projects unless the product owner explicitly chooses a different onboarding model. If adapting an existing app or a close industry match, preserve its proven identity and customer journey while applying the same restrained palette and contrast rules; do not force the generic 13Studio look.

Read [docs/BUSINESS-IDENTITY-AND-COLOUR-STANDARD.md](./docs/BUSINESS-IDENTITY-AND-COLOUR-STANDARD.md) for the complete implementation and QA contract.

## Objective-to-system design (mandatory)

- Read [docs/OBJECTIVE-TO-SYSTEM-DESIGN-STANDARD.md](./docs/OBJECTIVE-TO-SYSTEM-DESIGN-STANDARD.md) before substantial product design, screen redesign, feature planning, architecture decisions or project adaptation. It is mandatory for Iteration 13 and portfolio work; do not treat it as an optional workshop.
- Start with the business objective in approximately three or four plain-language words, then trace the human problem, desired journey, required capability, interface, technical implementation and acceptance test. Keep objective-to-screen-to-test traceability throughout development.
- During screen-by-screen QA, evaluate purpose, audience, orientation, hierarchy, affordances, complete content, states/feedback, recovery, accessibility/responsiveness, system truth and evidence. Apply this now to the active Iteration 13 Store/Briefcase redesign; do not wait for a future project or require the product owner to repeat the instruction.
- For substantial products/redesigns, maintain linked Business Understanding, Experience & Functional, and Technical & Verification maps in project documentation. For small changes, use a compact traceability checklist. Keep the objective visible as complexity increases.
- Adopt the agent-native inspection lessons documented from Expo Exact: inspect rendered screens, accessibility/layout/state/logs where tooling supports it, drive real interactions, make critical journeys repeatable, control time in tests where practical and tie evidence to the tested build. Do not replace the existing PWA stack with Exact; it is pre-1.0 and an isolated experiment only unless separately evaluated and approved.

## Design intelligence and experience quality (mandatory)

- Read [docs/DESIGN-INTELLIGENCE-AND-EXPERIENCE-QUALITY-STANDARD.md](./docs/DESIGN-INTELLIGENCE-AND-EXPERIENCE-QUALITY-STANDARD.md) alongside the Visual Direction and Objective-to-System standards before substantial visual planning, screen redesign, design-system work or visual QA. It is mandatory for Iteration 13 and portfolio projects; do not treat it as optional inspiration.
- Select a dominant visual genre (Quiet, Character, Atmosphere, Data or Loud) with a reason tied to the product, audience and task. Use secondary expressions deliberately; never impose one visual style on every screen or copy a reference product.
- Research relevant real products and complete task flows when the decision warrants it. Translate findings into the target business context and distinguish evidence from assumptions.
- Inspect the existing theme/component system before changing it. Maintain one source of truth for tokens and shared components; do not add competing libraries or duplicate design systems.
- For substantial products, provide a rendered development-only design-system showcase where practical, covering foundations, contrast pairs, component variants/states, realistic content and representative compositions. Keep it out of customer navigation and do not expose private data.
- Review real screenshots and interactions at narrow mobile and desktop widths; check hierarchy, surfaces, text, overflow, accessibility, state feedback, motion and cross-screen consistency. Screenshot-only acceptance is insufficient.
- Expo design-system and shadcn DESIGN.md/showcase workflows are transferable references, not instructions to migrate stacks or install dependencies. Rive and motion galleries are optional; use them only when they improve the product.
- Apply this standard immediately during Iteration 13's active Store/Briefcase redesign and screen-by-screen QA. The detailed contract is the linked standard; future chats must read it rather than relying on chat summaries.

### Mandatory project genre decision and design-direction brief

Every new app and every material visual/experience redesign must have an explicit, project-specific design-direction decision **before substantial screen implementation**. This is a workflow gate, not optional inspiration and not a request to apply a generic theme.

- Understand the actual business, audience, positioning, customer/staff tasks and operating context first. Use the supplied brief and verified repository evidence; do not invent business details.
- Select one dominant genre from **Quiet, Character, Atmosphere, Data or Loud**, with a concise reason tied to that project's audience, business objective and primary tasks. These are practical art-direction lenses, not an exhaustive taxonomy or rigid templates.
- Record deliberate secondary genre influences and where they belong in the journey (for example, Quiet for customer account, Data for operations, Loud for a launch campaign). Do not force every route into one treatment or let adjacent screens feel like unrelated products.
- Translate the decision into a compact project-specific direction brief: brand/positioning, visual principles, typography and hierarchy, colour/surface approach, imagery, density/composition, motion/interaction, accessibility/performance constraints, and references/research findings where useful.
- For a new project, put the decision in its project `AGENTS.md` and `DESIGN.md` (or equivalent) before substantial UI work. For an existing project, inspect its current design system and proven journey first; preserve the established direction unless the brief or evidence warrants a change, then record any confirmed refinement in the project docs.
- Apply the direction across the complete experience—Store/landing, customer request and Account, staff/admin/Briefcase, receipts and important states—not just the homepage. Genre can vary by task/screen while shared identity, tokens and components remain coherent.
- For every visual update, check whether the change remains consistent with the project's recorded genre and task purpose. Do not restart genre selection for a small correction; revisit it only when product positioning, audience or primary use materially changes.
- Use the canonical [Design Intelligence & Experience Quality Standard](./docs/DESIGN-INTELLIGENCE-AND-EXPERIENCE-QUALITY-STANDARD.md) for definitions, research, design-system practice and QA. A genre label alone is not a design brief and does not prove quality.

**Stop/go rule:** do not begin substantial visual implementation until the project genre and its business rationale are recorded. If the brief is insufficient to choose safely, make the best evidence-based recommendation and ask only for the one decision that genuinely requires the product owner.

## Interaction clarity and feedback (mandatory)

- Read [docs/INTERACTION-CLARITY-AND-FEEDBACK-STANDARD.md](./docs/INTERACTION-CLARITY-AND-FEEDBACK-STANDARD.md) before implementing or reviewing customer-facing interactions, forms, navigation, account workspaces, status feedback, notifications or error/success states.
- Every action must look actionable before hover, use the correct semantic control, expose visible focus/pressed/disabled/loading states and provide truthful contextual feedback. Toasts must never be the sole record of important outcomes.
- Apply the standard's contrast, touch-target, mobile-first, account-workspace and end-to-end QA requirements to all new and existing projects. Project-specific `AGENTS.md` files should link to the canonical standard rather than inventing competing rules.

## Evidence-led change and regression-prevention protocol

Apply [docs/CHANGE-SAFETY-STANDARD.md](./docs/CHANGE-SAFETY-STANDARD.md) to every feature, bug report, visual complaint, install issue, and project adaptation. That document is the canonical cross-project method; the summary below is an implementation reminder, not a competing policy.

1. **Observed behavior beats assumptions.** A product owner's report that a feature works on a real device is evidence to preserve and verify in context—not an invitation to rewrite it. Record what was observed, on which version/device/path when known, separately from any suspected cause.
2. **A complaint starts diagnosis, not automatic repair.** Before changing code, compare the deployed version/commit with the current source and recent commit history. Reproduce or inspect the relevant browser/device behavior when possible. Identify the first proven failure and the smallest affected surface; do not treat a proposed cause as a fact.
3. **Protect unrelated functionality by default.** Define the task's scope and mark protected/working behavior before editing. A product-card task does not authorize install, authentication, service-worker, offline, persistence, upload, or routing changes unless evidence demonstrates a dependency or the product owner explicitly authorizes them.
4. **Review the proposed diff before pushing.** Inspect changed files and behavior against the task and approved baseline. Check protected files, event lifecycles, identity/configuration, and side effects. Any unexplained protected-file change is a stop-release condition: revert or justify it with evidence before continuing.
5. **Verify the actual result.** Run focused tests and the available type/lint/build/CI checks; inspect their actual outputs. Check the deployed commit and status when accessible. Report separately: code changed and commit created; changes pushed/merged; checks actually run and results; deployment status; and browser/device/offline QA still required. A commit, green CI, or successful push is not proof of live deployment or real-device behavior.
6. **Unexpected result: stop and find the first failure.** Do not stack speculative fixes. Compare source, commit, deployment/cache state, protected implementation and browser evidence; repair the first proven cause, then rerun relevant checks.
7. **Keep the release focused.** Bundle related changes into one reviewed commit where practical. Never force-push or rewrite history without explicit authorization. The product owner handles Vercel deployment unless they delegate it.

These rules complement—not replace—the PWA installation lock and other project-specific protected contracts. Preserve known-good installation and chatbot behavior unless an explicit authorized task and evidence require a narrowly scoped change.

## Iteration 13 Business OS product contract

- Iteration 13 demonstrates one business product: **Store → Briefcase → Login**. Store is customer-facing; Briefcase is the owner's Business OS; Login is the one-word owner entry. The **Admin Hub B.O.S. Briefcase symbol is the product mark and PWA icon**; use the existing briefcase artwork consistently to identify the owner workspace. Keep it a discreet owner-workspace affordance in customer-facing navigation; never add a public "Admin" navigation destination.
- The owner Briefcase owns Store CRUD (services/products, prices, media, visibility, announcements), business theme, customer records, jobs/orders, receipts/BUR-ready exports, calendar, custom priorities, insights/projections, settings and My Notes. Expose only functions that are implemented; label prototype/local behavior clearly.
- Business theme means a selectable accent colour/palette and custom colour, not only light/dark. Apply it consistently and preserve accessible contrast.
- Demonstrate the BoardSignal-derived 25 GB monthly capacity benchmark and high-volume customer-day use case as supplied by the product owner. Explain that provider plan, file storage, bandwidth, database operations, API calls, messaging and AI usage are distinct. Never imply unlimited capacity or live metering without telemetry.
- Keep actual receipts/confirmed sales separate from quotes, unpaid work and projected sales. Owner-defined job priorities must be based on persisted preferences and actual job states. WhatsApp invitations must be customer-scoped, revocable and tied to the correct customer/domain.
- The current demo remains browser-local. No real Gmail owner authentication, shared server records, live 25 GB metering, cross-device sync, customer WhatsApp delivery or BUR compliance is implied until implemented and verified. Never enter real customer records into this demo.

## i13 B.O.S. opening experience and symbol

- The first screen is the **business identity setup form itself**: “ITERATION13 / BUSINESS OS”, “YOUR BRIEFCASE STARTS HERE”, business name, currency, one-to-three brand colours, first customer offer, media option and live Store / Account / Briefcase preview. Do not insert a separate generic landing or choice screen before it.
- The first screen must offer a prominent but secondary **Flagship experience** invitation before the visitor enters any details. It opens the working Junk Park BW example at `https://iteration13.vercel.app/` in a new tab, preserving the visitor's in-progress setup in the original tab. Label it clearly as an example, not the visitor's saved business.
- The visitor can inspect the example first, return to the still-empty setup form, and then enter their own details. Do not silently prefill or overwrite their setup with example data. If a future, verified share-snapshot import is added, it must be a separate explicit action and preserve the visitor's own saved data.
- The live identity preview updates Store, Customer Account and Owner Briefcase together as the visitor types/selects. The Admin Hub B.O.S. Briefcase symbol is the actual artwork already used by the PWA icon; reuse it to identify the owner workspace and installed app. Do not substitute a generic emoji, unrelated illustration or text-only mark.
- Only show controls that perform the advertised action. Keep explanatory labels and journey stages non-interactive unless wired to a real action. The primary action creates the visitor's Business OS; the flagship link explores Junk Park BW in a new tab; when a saved business exists, retain a separate explicit **“Continue saved business: [business name]”** action without auto-opening it.
- The sample/example must never be confused with the visitor's saved business. Do not overwrite, rename or merge the visitor's saved business, orders, customer data or owner workspace when opening an example.
- Screen-by-screen redesign is the release workflow: implement one agreed screen, push it to `main`, report the exact commit and checks, then stop for product-owner QA. Do not redesign the next screen until the product owner reviews the current checkpoint and supplies feedback.
- Opening-screen QA must include 320, 360, 390, 430 and desktop widths; keyboard operation of the flagship link and setup controls; opening the example in a separate tab; returning to the untouched setup form; first-time setup; existing saved-business safety; horizontal text and no clipping/overflow.


## Mandatory Business OS adaptation contract

When the product owner asks to look at Iteration 13, adopt Iteration 13, or use it as the OS template for a new or existing project, apply the Portfolio Product & Engineering Handoff and the focused visual/accessibility/operational standards. Do not treat that request as permission to copy 13Studio branding or demo architecture.

Preserve these cross-project capabilities unless the product owner explicitly removes them:
- A compact customer-facing Store/catalogue with the complete service/product description, a visible full price (or honest "From" / "Price on request"), and a direct action on every card.
- A useful customer account with customer-scoped order history, accurate status, price/payment balance and a receipt/payment record that can be opened and printed/saved.
- The matching owner/admin order record with the same price, status, payment and receipt information. Customer and owner views must use the same underlying record and authorized data path.
- A concise, operational owner Briefcase for CRUD, customer work, receipts/records and business settings, adapted to the actual business.
- The compact WashRide-inspired composition and information density across Store, booking, account and admin—not only the homepage.

Brand, business terminology, service catalogue, prices, visual assets, account extras and layout can change for project context. Existing project data/auth/security and protected features remain authoritative. Never copy sample prices, localStorage architecture, game mechanics, demo login or unsupported claims into production apps. For missing prices use "Price on request" until verified; never invent.

Readability is a release blocker: no clipped/truncated customer descriptions, no hidden prices, no faint text, no accent-colour contrast failures. Normal text/control labels ≥14 CSS px; supporting metadata generally ≥12 CSS px; WCAG 2.2 AA contrast ≥4.5:1 normal text and ≥3:1 qualifying large text. Never achieve compactness by shrinking or clipping text.

## Dynamic business example sharing and owner shifts

- The owner can generate a share link from the current Briefcase business identity. The link contains only customer-facing setup (name, currency, palette, catalogue, announcement and public reward settings); never include customer requests, contact details, messages, payment records, private receipt profile fields, owner notes or activity history.
- A shared link opens a business-specific choice: explore the named example or create a separate business. The example is copied into a visitor-specific browser-local namespace keyed by the share ID. Visitor edits persist in that browser and never overwrite the owner's local workspace. The URL carries the public example snapshot so a new visitor can open it without a backend; this is demo sharing, not secure cloud persistence or analytics.
- Keep the CTA explicit: **“Explore the [Business Name] example”**. Do not hard-code Lemonade Stand or another fixed sample business into the shared journey.
- Owner shift time measures the period the Briefcase screen is open. Successful owner entry starts a new shift; navigating between Briefcase tabs keeps it active; leaving the Briefcase, closing/reloading the page, idle lock, maximum duration or sign-out ends that shift. Signing in alone is not a shift and a previous shift must never resume on a later screen opening.
- Preserve the one-word demo access flow and existing 30-minute idle lock / configurable maximum duration. A visitor's shared example remains browser-local and is not a production customer-data boundary.

## Reusable product principles
- Customer action first. Make the next step obvious, reduce unnecessary navigation, and keep copy concise.
- Mobile-first, accessible, legible UI; WCAG 2.2 AA contrast is the baseline. Apply compact, task-focused information density across every surface—not only the homepage—including booking, customer account and admin pages. Avoid oversized headers/cards, redundant welcome/hero sections and unnecessary vertical whitespace; keep operational information scannable without making controls cramped. Verify keyboard focus, narrow layouts, empty/error/loading states and touch targets.
- For visual planning and QA, follow `docs/VISUAL-DIRECTION-STANDARD.md`; its compactness requirement applies to all routes and screen types, while visual identity remains industry-specific.
- Real workflows over decorative controls. Validate forms, persist state, expose useful feedback, and make admin changes visible to the customer view. Use visible press/focus states and accessible, dismissible toasts for meaningful outcomes; never claim a local write succeeded unless localStorage accepted it. Avoid JavaScript alert/confirm for routine UX.
- Keep account creation proportionate. Let customers explore before requesting credentials unless a real product requirement demands otherwise.
- Minimize Firebase reads/writes. Do not change Firebase config, rules, collections or production data without explicit instruction.
- Keep demo data, project-specific requirements and unverified ideas distinct. Local browser storage is not shared persistence, authenticated access, a server database or cloud synchronization.

## Operational transparency — show genuine work and outcomes

- Apply `docs/OPERATIONAL-TRANSPARENCY-STANDARD.md` to every relevant customer and staff/admin workflow. It complements the mandatory WashRide visual reference; both standards apply together.
- Make genuine work legible at the moment it matters: what is being searched, checked, saved, uploaded, reviewed, assigned, processed or completed; what actually happened; and what the next useful action is.
- Drive progress, statuses, timestamps and activity history from real handlers, persisted records or authoritative integration responses. Never invent stages, percentages, queue positions, completion estimates, payment confirmation, message delivery or background activity.
- Distinguish requested from confirmed, local from remote, cached from synced, pending from completed, and sent from delivered. State offline and integration limits honestly.
- Keep the experience compact and accessible. Customer views explain their own record and next step; admin views expose actionable operational context. Enforce privacy and role/record authorization before showing activity.
- For instant work, use concise confirmation instead of theatrical loading. Never slow a system down to make effort appear greater.

## Demo behavior
- The customer service-order demo on `/` uses localStorage intentionally so a reviewer can submit an order without Firebase credentials.
- Demo services, prices, media URLs, announcements, customer requests and statuses are editable locally. The admin demo is a prototype control surface, not a security boundary and not suitable for real customer data.
- The requested timeline date is a customer preference, not a confirmed delivery commitment. No payment is taken.
- Never describe local-only changes as synced to a server or shared with another device.
- Preserve the PWA pattern lab at `/patterns`, the iPhone installation guide at `/iphone-install`, and the existing offline guide.

## Installation — protected, do-not-touch-by-default behavior

### Regression stop rule — install UI is not up for redesign
- Never add a desktop/Android install explainer, browser-menu walkthrough, fake prompt, fallback modal, or “Continue on the website” install screen. That exact class of regression is prohibited.
- The only desktop/Android install UI is the branded CTA shown while a real, retained `beforeinstallprompt` event is available; its click must call the event's `prompt()` immediately. If the event is absent, show no install CTA. iOS Safari alone may show the Share → Add to Home Screen guide.
- For branding work, edit icon files and identity metadata only. Do not edit `src/app/pwa-register.tsx`, the early capture script in `src/app/layout.tsx`, or install visibility/event handling unless the product owner explicitly requests an install-mechanics change.
- The identity verifier must scan all active UI source files for forbidden generic install copy, not just the primary PWA component. A check that passes only because it scans one file is insufficient.
- If a user sees install UI that is absent from source, inspect the actual deployed commit and service-worker cache version first. Bump the app's cache namespace when a stale shell must be retired; do not rewrite a working prompt to mask stale deployment/cache state.
**The install flow is a protected foundation primitive, not a design component.** For branding, icon, color, typography, layout, copy, catalogue or account work, do not edit the install runtime or its event flow. Change only the relevant icon assets and metadata references. Any install-mechanics change requires an explicit product requirement, a focused diff, checks, and browser QA.

- Preserve the early `beforeinstallprompt` capture in `src/app/layout.tsx`, the retained one-shot event, the `iteration13-open-install` click event, and the user-initiated call to the native browser prompt in `src/app/pwa-register.tsx`.
- **Native prompt first:** when the browser supplies `beforeinstallprompt`, retain it and invoke `prompt()` directly from the user's branded install click. Do not consume it during page load, defer the call behind another user interaction, or replace it with a custom imitation.
- **No generic install explainer/modal on desktop or Android.** The install CTA is visible only when a retained native prompt is available. If the browser has not offered a prompt, do not display a dead CTA or a modal telling users to use the Chrome/Edge menu.
- **iOS exception:** because iOS Safari does not provide `beforeinstallprompt`, show concise Share → Add to Home Screen guidance only in iOS Safari. Do not show that manual guide as a substitute on desktop or Android.
- Keep the blocking embedded-browser handoff and `/iphone-install` Safari guide, including referenced media assets. A social referrer alone is not proof that the page is inside an embedded browser.
- Inspect both `public/manifest.webmanifest` and `src/app/manifest.ts` before changing manifest output. Verify which manifest Next.js actually serves; do not assume similarly named files are interchangeable.
- Change icon artwork separately from install mechanics. Keep valid manifest icon paths, MIME types, purpose and supported sizes. Do not delete or rename an icon until every reference is updated and the built manifest/assets have been checked.
- Keep service-worker cache namespaces scoped to Iteration 13. Preserve update detection, the visible refresh action, offline fallback and existing privacy boundaries. Do not cache private Firebase responses as public content.
- `npm run verify:identity` guards install-flow invariants and runs as part of `npm run build`. After any PWA asset/metadata change, run identity verification, lint and build; inspect the served manifest/assets. State that real Chrome/Android and iPhone/Safari testing remains for the product owner unless it was actually performed.
- **If installation regresses, do not improvise a new install UI.** Stop and inspect `main`, the deployed commit, `src/app/layout.tsx`, `src/app/pwa-register.tsx`, `src/app/pwa.css`, `src/app/install-card.css`, both manifest declarations, icons, `public/sw.js`, and verifier output. Compare the native prompt/card behavior to the approved Africhiko implementation and Iteration 13's tested platform paths. Fix the first proven failure, strengthen the guard if it missed the regression, then run the full checks. Restore the last known-good behavior instead of adding another prompt, modal, fallback, or listener.

## Verification and reporting
Run `npm run verify:identity`, `npm run lint`, and `npm run build` when the available environment permits. Report the exact commit/branch, checks actually run, deployment status separately, and concise QA steps. A successful GitHub push does not prove a successful Vercel deployment.


## Service Guide integration contract
- \`src/app/ServiceGuide.tsx\` is a scripted navigation assistant for this prototype, not AI or live support. Read \`CHAT-WIDGET-RESEARCH.md\` and the “Deterministic Service Guide” section in \`FOUNDATION-BLUEPRINT.md\` before adapting it.
- Keep its customer/admin actions wired to the existing page state and real handlers. Do not duplicate forms/data, invent completed actions, or make the guide required for the primary journey.
- Mount the guide outside the shared Store / Account header as a compact right-edge floating control; never place it inside primary navigation. Keep it closed until explicitly opened—no unsolicited teaser or contextual hint bubbles. The closed overlay root must use pointer-events:none so it cannot intercept page taps; only the launcher, open panel and backdrop may receive pointer input. Preserve mobile safe areas/dynamic viewport, keyboard/Escape support, reduced-motion styles, session-only history and truthful local/offline wording.
- In a new project, replace demo labels and actions with project-specific workflows, verify authorization for admin actions, and only add network/AI/human handoff integrations when explicitly designed and genuinely implemented.


## Customer account workspace adaptation contract

- The reusable account implementation is `src/app/AccountWorkspace.tsx`, integrated with `src/app/page.tsx`. Preserve and build on its useful account-holder capabilities: request/order history and status, email filtering, project-specific progress/gamification, a lightweight journal, a per-request customer ↔ admin conversation, and image/video/PDF attachments where the target project's upload rules allow them.
- For every new project and every existing project whose account is being improved, inspect that project's real customer journey, data model, authentication, staff/admin workflow, upload endpoints, offline strategy and privacy/security rules first. Then research the target product and audience online before choosing account extras, interaction metaphors, terminology, hierarchy or visual treatment. Use primary product sources and credible UX research (for example, Baymard's account/dashboard consistency guidance) where relevant; cite/record useful findings in project docs. Replace Iteration 13 labels, sample services, journal prompts, status names and helper copy with the target project's own context. Do not transplant a spa garden, game, prices, treatments, customer messages or business-specific content unchanged. Theme-specific extras are optional: choose something genuinely useful for this product, or omit gamification entirely.
- The account should help a customer take the next useful step: see their own history, understand status versus confirmation, message the responsible team on a specific request, share relevant files, and return to supported project-specific extras. Keep sign-in proportionate and never reveal another customer's records.
- Apply [Interaction Clarity & Feedback Standard](./docs/INTERACTION-CLARITY-AND-FEEDBACK-STANDARD.md) to every account control, navigation path, message composer, upload state, empty/loading/error state and confirmation. The dashboard must expose direct paths to supported account tasks; avoid deep navigation and transient-only feedback.
- For account structure, consult Baymard's [Accounts & Self-Service best practices](https://baymard.com/research-articles/current-state-accounts-selfservice) and [Account Dashboard research](https://baymard.com/ecommerce-design-examples/58-account-dashboard). Adapt findings to the actual product rather than copying ecommerce-only features.
- In this prototype, request data, conversation messages, statuses, garden progress and journal notes are browser-local. Customer and admin communication is a same-browser demo thread only; it is not email, live chat, a remote inbox, or cross-device sync. File attachments upload to UploadThing only while online (images/PDFs max 4 MB; videos max 16 MB); they are not queued offline. Never claim otherwise.
- When adapting to a real production app, replace local-only account state with a verified authenticated data path, enforce ownership and staff authorization at the server/security-rule boundary, and connect messages/notifications to a real team inbox only when the backend and delivery path are implemented and tested. Do not weaken security rules or expose all requests to make the UI work.
- Keep optional account extras and their data collection proportionate. Gamification should be playful and project-specific, never a misleading health, performance or customer-worth score. Journal privacy and retention must be stated truthfully.
- Verify customer-created messages/files are visible to the authorized staff workflow, staff replies/status changes return to the correct customer view, invalid/oversized files fail clearly, and offline text/local-state behavior is distinct from online upload or remote delivery. Update `README.md` and `CLONING.md` with any project-specific limits.


## First-run Business OS setup — minimum viable customer offer

- In the generic Iteration 13 Business OS onboarding, after business name and one-to-three brand colours, require the owner to create at least one service/product listing before entering the demo workspace. Require a name and price; description and image are optional.
- Reuse the existing UploadThing service media picker for optional images and show a clear branded placeholder when no image is supplied. Respect upload size, connectivity, progress, error and success states. Do not fake a completed upload.
- Preview the first listing in the Store identity preview. Save it into the same service collection used by the existing customer Store and owner service CRUD; do not create a separate onboarding-only record.
- Start a fresh demo with an empty catalogue rather than irrelevant inherited sample services. Existing saved demo catalogues must remain intact.
- Owner dashboard labels and explanatory text must be readable, with a 14 CSS px minimum for supporting copy and metric labels. Never let metric numbers remain visible while their labels/explanations disappear. Maintain strong contrast against each card surface.


## Iteration13 product identity and guided adoption
- Iteration13 is the reusable Business OS product, not merely a colourable storefront. The briefcase-in-your-pocket metaphor is the primary identity; the briefcase mark should recur in the app icon, owner entry and Briefcase workspace.
- First-run guidance should teach the connected Store · Account · Briefcase model through a live preview and a short optional journey. Explain the owner's keys as access to customers, jobs, money, records, store presentation and insights—not simply brand-colour controls.
- Preserve a generic, editable base. Niche-specific clones can be refined for a particular market while Iteration13 remains a flexible demonstration and template.
- Motion and signalers clarify real state changes, respect reduced motion and never replace persistent records or truthful operational status.


## Product-owner clarification — briefcase intent, shifts and compact account (2026-11-13)

This clarification overrides any interpretation that adds an unnecessary intermediate shift-start step:

- The single footer 💼 Briefcase click is explicit owner intent. It opens the owner access flow; once access is granted, that same journey automatically starts the work session/shift. There is no separate Start Shift button, no second confirmation, no extra navigation or repeated click. Do not ask the owner to click again to declare the intent already expressed by opening the Briefcase.
- Record the session/shift start automatically at successful access. Provide one clear End session / Sign out action. Apply the configured maximum session duration and automatically expire the session at its limit. Do not confuse browser inactivity with the owner's decision to start work. If a production backend exists, record timestamps server-side; browser-local timestamps in this prototype are illustrative only and must be labelled accordingly.
- Customers must never see private owner shift duration or staff attendance. Show only truthful business availability, the customer's request status, last update and a response estimate only when the business has actually set one.
- Keep the customer Account compact and action-led: one clear account heading, one activity lookup, selected items only when present, the request list as the durable status record, and direct access to messages/receipts/rewards. Remove repeated headings and duplicate status/notification summaries. Remove test-notification controls and demo reminder theatre from ordinary customer-facing Account UI.
- The chosen primary, secondary and optional highlight brand hues must all be visibly and purposefully represented across Store, Account and Briefcase, with a distinct visual treatment per surface. Do not collapse secondary/highlight into primary or use them as low-contrast text. Preserve neutral readable surfaces and WCAG AA contrast.
- Keep the public admin entry as one icon-only footer Briefcase. The footer may also show a separate, clearly differentiated 🎒 BACKPACK / Personal OS link to the canonical Iteration 14 app; it is a cross-system destination, not another owner/admin entry. Never add a duplicate customer Account / “My account” link there; customer Account is accessed from the header. Do not add Admin/Staff/Login navigation or a second owner entry affordance. The one-word access field remains the only credential field. Production access must use server-side `ADMIN_PASSWORD`, fail closed when absent, and must not use the prototype's local demo word as production authentication.

## Product-owner clarification — Care, availability and palette roles (2026-11-13)

- The customer-facing counterpart to the owner's **Shift** is **Care**. Keep the word human and relationship-led; do not rename it to Request Journey, Progress or Turnaround.
- Care is the customer's view of the business relationship: request received, current status, latest genuine business update, conversation and the next useful action. It may use a heart motif integrated with the business monogram/logo so it feels like the business is caring for the customer, not like a generic unrelated icon. Prefer a small, recognizable brand-linked mark over a decorative illustration.
- The owner sees Shift duration and expiry. The customer must never see that private timer. The customer sees only their own request timestamps/age and real updates. Never invent response countdowns or claim work is happening continuously.
- Business Availability is a separate customer signal, controlled by the owner with three clear traffic-light states: green **Available**, amber **Limited**, red **Unavailable**. Use text labels as well as color so the meaning is accessible. An expected next operating period may be shown only when the business has actually configured one.
- Keep the clocks separate: owner Shift, customer Care/request age, business Availability, and an optional configured response estimate. They must not be conflated.
- For this browser-local prototype, owner Shift starts automatically after successful access through the single footer Briefcase flow. It measures the time the Briefcase screen is open, not time merely signed in. Moving between Briefcase tabs keeps the same shift; leaving the Briefcase, closing/reloading the page, the 30-minute idle lock, maximum duration or sign-out ends it. The next successful Briefcase opening starts a new shift; never restore or resume a prior shift. Default maximum duration is 12 hours and the owner may choose 1–24 hours. Manual end and automatic expiry are distinct recorded events.
- The customer Account stays compact and action-led. Remembered email lookup is secondary; selected items are a small expandable basket; older request details, receipts, messages and rewards stay available but collapsed; notifications and request status share one Care activity feed. No test notifications or example reminder theatre in ordinary customer UI. Optional racing/reward experiences stay collapsed.
- Use all distinct selected brand hues purposefully across Store, Account and Briefcase. Primary establishes identity/action, secondary supports Store/Account grouping, and highlight is a restrained signal/accent. If only one or two hues are selected, do not fabricate additional brand colors. Maintain neutral surfaces, readable text and WCAG AA contrast.

## Delivery checkpoint — Care and Shift implementation (2026-11-13)

Before considering this work complete in QA, verify on a fresh browser profile and a returning profile:

1. A customer with remembered details lands on a compact Account with one Care card, the correct request, actual received age and latest saved business update.
2. Customer availability reflects the owner's green Available, amber Limited, or red Unavailable setting; no owner shift duration or staff attendance is exposed.
3. The selection basket, older request details, conversations, receipts, rewards, and racing feature remain reachable but collapsed until requested. No customer test-notification button or sample reminder appears.
4. The one footer Briefcase click opens access. Successful access starts Shift automatically; there is no separate Start Shift control.
5. The owner sees elapsed Shift time and expiry, can configure 1–24 hours (12-hour default), manually end the shift, and is automatically expired at the limit. Manual end and automatic expiry are separate local events.
6. After 30 minutes idle, Briefcase access locks and the current screen-based Shift ends. Reopening the Briefcase after access is granted starts a new Shift; a previous Shift is never resumed.
7. Verify one-, two-, and three-color palettes across Store, Account and Briefcase. Distinct selected hues must remain visibly distinct, decorative use must not reduce text contrast, and functional text must remain readable.
8. Treat all timers and event records in this prototype as browser-local illustration, not secure authentication, authoritative attendance or cross-device synchronization. Production requires server-side session enforcement and timestamps.

## Current implementation state — 2026-11-13

The Care / Shift / Availability work is implemented in the prototype source on `main`:
- `src/app/AccountWorkspace.tsx`: compact customer account, Care card, business availability indicator, unified updates, expandable basket and secondary account details.
- `src/app/page.tsx`: owner Shift/session lifecycle, configurable maximum duration, inactivity lock, separate manual/automatic end events, and owner-controlled availability.
- `src/app/globals.css`: responsive Care and Shift styling plus intentional primary/secondary/highlight palette roles.
- This is still a browser-local prototype. The required acceptance checks above remain a human QA checkpoint; do not mark the experience production-secure or deployed until verified.
## Guided UI redesign and owner-QA release sequence (mandatory)

The product owner has approved a top-down, screen-by-screen redesign of the Iteration 13 opening experience. All future chats must follow this sequence and must not redesign multiple screens ahead of the owner's QA checkpoint.

### Product direction
- Design Iteration 13 as a guided, mobile-first **Business Operating System experience**, not a generic website builder, marketing site or conventional SaaS dashboard.
- Keep the product proposition plain-language: **“Your business in your pocket.”** The owner brings their business name, products/services and visual identity; the experience demonstrates how a connected Website, Web app and App can help customers discover, request and return.
- Keep the hierarchy clear: **Admin Hub** is the provider/company; **i13 B.O.S.** is the product; **Iteration 13** is the interactive configuration and exploration environment.
- The owner journey is **identity setup → Store → customer Account/request → optional promotion/game → owner Briefcase → Admin Hub handoff**. Ordinary visitors land directly in the Store and are never routed through owner identity setup. Make the next action obvious at every stage.
- Prefer a light, premium, calm customer-facing Store and Account, with a more focused owner Briefcase. All three share the business identity and restrained palette.

### Screen-by-screen delivery protocol
1. Inspect the current screen, its state/data dependencies, navigation, responsive behavior, existing design tokens/components and protected adjacent workflows.
2. Implement only the opening screen or next screen explicitly agreed for the current QA round. Do not pre-emptively redesign later screens.
3. Preserve working behavior and data contracts. Do not remove or fake setup persistence, service creation, customer requests, owner workflows, share isolation, media upload, offline behavior or PWA installation.
4. Review the actual diff and run available focused checks, typecheck, lint, identity verification and build where feasible. Report precisely what ran and what did not.
5. Push the completed screen to main when authorized. Give the owner the commit and a concise QA checklist. Stop and wait for their findings/approval before moving to the next screen.
6. When QA feedback arrives, inspect the actual deployed/source state, reproduce the first failure where possible, fix it, re-verify, and only then proceed.

### Global readability and layout acceptance — release blocker
- **No vertical text anywhere.** Do not use vertical writing modes, rotated labels, character-by-character wrapping, narrow grid tracks, forced word breaks or layout constraints that collapse words vertically. Keep all text horizontal.
- Use min-width: 0 only where it supports a healthy responsive layout; do not let it collapse content into unreadable columns. Use minmax(0,1fr) with sensible minimums and stack controls when necessary.
- Long business names, service names and labels must wrap naturally at word boundaries. Avoid word-break:break-all, overflow-wrap:anywhere on ordinary copy, fixed-height text containers, clipped text and line clamping for essential content.
- Normal body/control text must remain at least 14 CSS px; secondary metadata generally at least 12 CSS px. Maintain WCAG 2.2 AA contrast: 4.5:1 normal text, 3:1 qualifying large text and meaningful non-text controls.
- Keep touch controls approximately 44–48 CSS px high where practical. Preserve visible focus, semantic controls, keyboard access, reduced-motion support and truthful loading/empty/error/success states.
- Design mobile-first and verify at 320, 360, 390, 430, 768, 1024 and 1440 CSS px. Test unusually long names, empty and populated catalogues, one and multiple services, and all primary navigation actions.
- Compactness comes from removing redundant decoration and reorganising information—not shrinking text, hiding content or clipping it.

### Redesign architecture
- Establish/extend coherent design tokens and reusable components before broad screen styling. Avoid accumulating arbitrary CSS overrides or !important patches. When touching an existing screen, consolidate relevant rules and remove obsolete conflicting declarations where safe.
- Keep Store cards media-capable (image or short video), with full service/product name, complete description, fixed price or honest “Price on request”, and a clear action. An announcement may lead the visual composition when present, but its action must lead directly into the real catalogue and it must never obscure or replace product/service discovery.
- Keep Account focused on customer requests, status, next action and records. Keep the Briefcase focused on next actions, customers/jobs, money/records, Store controls and insights.
- Connectivity/offline status should be compact and collapsible; it must not dominate the screen. Preserve the protected PWA installation experience exactly unless the owner explicitly authorizes an install change.
- Treat weather as optional, collapsible contextual information only if a real supported data source and useful placement are verified. Never add decorative or non-functional weather controls.
- Distinguish browser-local demo behavior from real cloud persistence, analytics, messaging, payments, hosting entitlements and production security. Never imply cross-device sync or production readiness without evidence.

### Current redesign checkpoint
- Current customer-facing redesign target: the Store. Ordinary visitors enter the Store directly; owner identity setup remains a separate owner-only workflow.
- Delivery model: one screen at a time; owner QA between screens.
- Do not begin the next screen until the owner approves the current screen or supplies corrections.

## Storefront presentation guardrails — November 2026
- The Store header already carries the business identity. Do not repeat it as a breadcrumb such as “Business name / THE STORE”; use a simple section label without slash separators.
- Keep the Store introduction compact so the catalogue remains the primary customer action. Do not repeat availability in both the catalogue summary and every listing card.
- A single published listing is valid content, not a reason to fabricate a second offer. Present one item as a deliberate featured card; use a balanced grid only when multiple real listings exist.
- Announcements are optional and must never become a separate hero, campaign panel or introductory screen. When present, render the announcement as a slim, legible ribbon at the top of the first real product/service media area; keep the product image, name, full price and selection action visually dominant. If no announcement exists, render no empty announcement space. If announcement media fails, hide only the broken image while preserving the text; never expose browser alt-text fallback.
- The owner Briefcase is a persistent primary access point: keep its button fixed to the bottom edge of the customer Store on every viewport, above page content and browser safe-area insets. Reserve sufficient bottom content space so it never obscures product actions or customer content. Scrolling, notices, announcement content and responsive layout must never hide, cover or push it off-screen. Preserve its real owner-login action; do not replace it with a decorative preview.
- For storefront presentation changes that alter the offline shell, update the app-shell version in `src/app/page.tsx`, `public/sw.js`, and `scripts/verify-offline.mjs` together. Preserve the existing user-approved refresh lifecycle.


## Storefront art direction — November 2026
- Customer/visitor entry is the Store. Do not place a separate i13 welcome page, product introduction, onboarding screen or selection screen in front of the Store. Owner business-identity setup is a separate owner workflow; it must never intercept an ordinary visitor. Shared example URLs must carry the sample-launch flag so a first-time visitor is hydrated into the published example Store before rendering; test this in a clean browser profile.
- The business identity and real offering lead the customer experience. Keep i13 B.O.S. / Admin Hub attribution and technical/offline state as quiet supporting information, with clear wording when expanded. Do not make visitors decode “Business Preview” or confuse an app-shell cache status with cloud availability.
- Do not keep iterating the same generic hero + announcement strip + catalogue template when visual QA rejects it. Reconsider the composition, typography, image treatment, colour, depth, component language and motion—not just spacing and borders.
- The target is finished, art-directed product quality: confident editorial hierarchy, distinctive but readable typography, purposeful negative space, disciplined surfaces, high-quality real media, precise controls, meaningful micro-interactions and responsive composition. Do not equate premium with red/black colours, oversized gradients, excessive rounded cards, shadows or animation.
- The actual product/service is the Store's hero. Do not add generic marketing headlines, separate campaign heroes or introductory slogans. When an announcement exists, place it as a small supporting ribbon at the top of the first product image; never duplicate it elsewhere in the Store. If an announcement image fails, hide the broken image while retaining readable announcement text.
- When no announcement exists, let the collection lead immediately; do not insert a generic marketing headline just to fill space.
- The Store collection should foreground real service/product imagery, complete name, full price and the real next action. If no media is supplied, use a deliberate typographic/abstract brand treatment based on the actual item name, not repeated initials, emojis, indices or fake product photography.
- Keep internal/demo counters out of the customer storefront. Preserve selected-item persistence and the customer Account workflow; do not discard or reset a customer's selection merely to simplify the presentation.
- Keep the announcement and catalogue compact on mobile while giving the actual offer/product enough visual weight to feel intentionally art-directed. Respect reduced-motion and accessible contrast/focus states.
- Any storefront shell change must bump and synchronize the shell version in `src/app/page.tsx`, `public/sw.js`, and `scripts/verify-offline.mjs`; preserve the approved update/refresh lifecycle.


## Product-owner clarification — announcement control and Store banner placement (2026-11-15)
- The owner must have a clearly labelled, persistent **Show announcement in Store** toggle in Briefcase → Store controls. Turning it off hides the announcement without deleting its saved text or image; turning it on restores it. Saving edited announcement content and enabling/disabling publication are distinct operations. Existing saved announcements without the new flag remain visible on migration.
- In the customer Store, place an active announcement inside the existing **Available offerings** storefront banner, using that under-used banner space as a concise business notice. Do not overlay or obscure the first product/service image. Keep the offering image, full name, price and selection action visually dominant. When no announcement is active, render no announcement row or reserved blank space.
- Mirror the same active announcement placement in the Briefcase live Store preview. Treat it as a restrained editorial update row inside the Store collection heading: warm paper surface, subtle brand-tinted mark and separators, complete readable message, optional thumbnail. Do not render it as a detached pale card or let it compete with the offering. The announcement remains optional, local-demo persisted and excluded when inactive from customer-facing Store and shared example presentation.
- This clarification supersedes the earlier instruction to place the announcement as a ribbon over the first product image. Keep announcement content and image intact when toggled off.


## Product-owner clarification — Store banner placeholder and video sound (2026-11-15)
- The Store header always keeps the **Available now / Limited availability / Currently unavailable** status signal visible independently and persistently beside the Store heading. Its green signal dot remains the availability indicator and is not conditional on announcement publication.
- When an announcement is enabled and has text or an image, the announcement replaces **“Available offerings” in the Store heading area**. Do not show “Available offerings” above or below a published announcement, and do not render a second announcement block. When no announcement is active, show “Available offerings” in that same heading position.
- The announcement and its image remain one editorial heading treatment, with the persistent availability signal alongside it. Mirror the same single-slot replacement behaviour in the Briefcase live Store preview. Preserve saved announcement text and image when publication is disabled. Existing migration behaviour for saved announcements without an explicit publication flag remains intact.
- Mirror the same single-slot replacement behaviour in the Briefcase live Store preview. Preserve the saved announcement text and image when publication is disabled. The existing migration behaviour for saved announcements without an explicit publication flag remains intact.
- Store and live-preview videos autoplay muted, loop and play inline. The entire visible video/media frame—not only the speaker badge or its text—is the tap target. The hit area must cover the full media surface, including any overlaid placeholder text and labels; overlays must never intercept taps. A direct tap/click anywhere on the video toggles sound without pausing playback; tapping again mutes. Show a compact, legible sound-state indicator. Provide keyboard activation and preserve muted autoplay if audible playback is rejected by the browser. Do not expose native controls that turn a sound tap into a pause action.
- This is the active QA checkpoint: complete and verify Store banner replacement and video sound interaction first, then stop for product-owner QA. Do not start Setup (stage 3), Account or Briefcase until the owner approves this checkpoint. Setup is the next planned screen after approval.
- This clarification supersedes earlier instructions in this file that said to remove the announcement row when inactive or to leave no reserved banner space. The placeholder and published announcement occupy one shared slot, never two.
- Any Store shell change must synchronize the app-shell cache version across `src/app/page.tsx`, `public/sw.js`, and `scripts/verify-offline.mjs`; preserve the existing update/refresh lifecycle.


## Product-owner scope update — compact Setup before Account and Briefcase (2026-11-15)
- The owner has explicitly expanded the current implementation scope to include the previously planned Setup refinement. Complete the single Store announcement slot, full-frame video sound hit area, and compact owner Setup together, then push and stop for owner QA.
- Setup is a three-step, mobile-first flow: **01 Business identity** (business name, currency and up to three brand colours); **02 First customer offer** (required name, industry and fixed price); **03 Announcement** (optional and collapsed until opened).
- Description and product/service media are optional details inside a collapsed disclosure. Announcement copy and thumbnail controls are also collapsed until requested. Existing values remain in state and are indicated in the disclosure summary; collapsing never clears or omits saved values.
- Keep the form compact: no oversized marketing hero, excessive vertical gaps or second long-form app demonstration. The preview belongs in the collapsed disclosure attached to the saved-status / Continue row on both desktop and mobile; do not reserve a permanent preview column or move the form below a second app mockup. Keep required offer fields visible in one compact row where width permits.
- Keep required offer fields visible and compact. Keep the live preview to a concise identity strip, Store / Account / Briefcase labels, one first-listing preview and the brand palette. Place it inside a native, keyboard-operable disclosure in the same compact row as the saved-on-device status and Continue action; it is collapsed by default and must not occupy a permanent second column or push the form below a duplicate app mockup.
- Keep setup typography readable: the business name and “at work.” form one high-contrast headline independent of the chosen accent hue. Use the accent for a decorative underline/surface rather than low-contrast text. Keep ordinary labels and supporting copy at 14px or larger, inputs at 16px, and metadata secondary but legible. On mobile, let the status, preview disclosure and Continue action wrap without horizontal scrolling.
- Preserve currency choices, one-to-three colour selection/custom colour, service creation, UploadThing media flow, announcement draft/image flow, local save, edit and overwrite confirmation behavior. Do not weaken required-field validation or change the local-only data contract.
- Store heading and availability status share one header row at mobile widths. The announcement replaces the heading in that row; availability remains visible beside it. Do not render a second announcement row or stack the status beneath the heading.
- For video, the complete visible media frame is the interactive target. Overlay text, badges and placeholder layers pass pointer events through; keep muted autoplay, loop, inline playback and keyboard activation; do not add native controls.
- Setup visual direction: Quiet is dominant because owners are identifying their business and entering essential information; Data is the secondary influence for currency, pricing and the operationally connected Store / Account / Briefcase preview. Use a light neutral workspace, high-contrast ink typography, restrained borders, one brand-accent underline and clear selected states. Avoid oversized campaign styling, tiny uppercase labels and competing card stacks. The WashRide reference contributes immediate brand recognition, strong hierarchy and an obvious primary action, not its dark car-wash palette or literal hero composition.
- This scope ends after Setup. Customer Account and owner Briefcase redesign remain deferred until the owner has QA'd and approved this checkpoint.
- Synchronize app-shell cache version across `src/app/page.tsx`, `public/sw.js` and `scripts/verify-offline.mjs` whenever Store changes alter the shell.


## Owner setup completion and action hierarchy (2026-11-15)
- Keep the live Preview collapsed and attached to the saved-device / Continue row. Its Store, Account, Briefcase, first listing and palette remain inside the disclosure; do not turn it into a permanent tall panel.
- Show truthful live **x/4 ready** progress for four essentials: business name, pricing currency, at least one brand colour, and a valid first offer (name, industry and price). Announcement is optional and never blocks setup.
- Clearly mark each essential and explain what remains. The final Create my Business OS action is the single dominant, full-width primary action; disable it until all four essentials are ready. Keep browser-local persistence wording adjacent and honest.


## Opening choice and continue-business flow — November 2026
- Keep the existing opening-screen layout and **01 Build my Business OS** setup path.
- **02 Continue Your Business instead** resumes the owner's existing business from the original browser-local storage keys.
- Do not create, seed, route to, or substitute any invented sample business or alternate exploration workspace.
- Load the saved business identity, catalogue, uploaded media URLs, announcement, customer requests, Account records, owner Briefcase notes and activity from their existing keys without reseeding, replacing or resetting them.
- Continue must preserve the existing workspace and remove only obsolete launch query parameters from the URL; it must not migrate, clear or overwrite browser-local records.
- Verify the existing workspace resumes unchanged, new requests still appear in Account and owner Briefcase, and the setup path remains independent. Keep Setup as the current QA checkpoint; do not redesign Account or Briefcase.

## Ministry visual implementation notes — 23 November 2026
- Dominant visual genre: **Quiet**, with a restrained **Data** expression inside Ministry Briefcase. Quiet suits citizens seeking clear, reassuring public-service guidance; Data is reserved for staff queues, triage and management information.
- Art direction: **Botswana Civic Modernism** — warm-neutral paper, deep institutional ink, accessible Ministry blue, editorial serif display headings paired with readable sans-serif interface text, fine borders and subtle depth. This borrows Luvie's Foods' disciplined hierarchy, warm surfaces, typography and careful form treatment; do not copy its food brand, red palette, dark storefront or retail language.
- Public Ministry and Citizen Account share one identity and token system. The citizen experience uses Ministry terms (services, enquiries, requests, updates), not customer/store language.
- Keep body and control text readable (normally 14px or larger), supporting metadata at least 12px, strong contrast, visible focus, touch-sized controls and natural wrapping. Never clip essential service or status text.
- Visual CSS is scoped to Ministry surfaces. Preserve the underlying Iteration 13 flows, Game Corner/racing game, account request/receipt/message behavior, PWA installation lock, service worker and offline behavior.
- Future visual changes must inspect this direction and the relevant journey before altering shared foundation CSS. Do not import Luvie's global stylesheet or copy its branding.


## Ministry visual system completion — 23 November 2026
- The intended genre is **Botswana Civic Modernism**: a contemporary institutional public-service experience, calm and credible, locally relevant without decorative stereotypes or fake government insignia.
- Treat Public Ministry, Citizen Account and Ministry Briefcase as one system with three role-specific environments. Shared tokens: institutional ink `#202b3c`, Ministry blue `#2458e8`, warm neutral paper `#f7f8fb`, white surfaces, muted readable text and subtle blue-grey borders.
- Public Ministry: clear identity/navigation, editorial service-led hero, visible citizen actions, compact service discovery and category-aware catalogue. Avoid retail/store language and commercial conversion patterns.
- Citizen Account: personal, reassuring, task-focused; foreground current enquiry, truthful status, next steps and updates. Do not turn it into a customer loyalty or shopping dashboard.
- Ministry Briefcase: restrained operational/data interface for staff and managers; sticky compact section navigation, legible queue/work panels, status signals and clear distinction between local demo data and secured cloud records.
- Use the scoped rules in `src/app/ministry-theme.css` as the Ministry presentation layer. Do not alter shared Iteration 13 foundation CSS or protected workflows to achieve visual changes.
- Keep text contrast, body/control text normally at least 14px, metadata at least 12px, visible focus, 44px-class touch targets, responsive wrapping and reduced-motion support.
- No official coat of arms, seal, flag treatment, Ministry endorsement or Botswana-specific photography should be fabricated. Use approved assets when supplied; until then prefer restrained typographic identity and abstract civic geometry over generic stock/business imagery.
- PWA installation identity remains protected under the Iteration 13 install contract. Ministry visible web metadata may be Ministry-specific, but do not change app name, icon assets or install title until the complete identity migration is deliberately implemented and verified as one change.
- This visual layer changes presentation only. It does not upgrade the owner demo gate to staff authentication, make browser-local Briefcase records cloud-persistent, verify official service content, or create integrations with 1Gov or government systems.
- QA visual journeys at mobile and desktop widths: Public Ministry service discovery → enquiry start; Citizen Account current request/history; Briefcase navigation, queue/work panels and forms. Verify no overflow, clipped text, low contrast or loss of existing interactions.


## Public landing visual upgrade — Botswana Civic Editorial (17 December 2026)

### Approved direction
- Public Ministry uses Quiet as its dominant visual genre and restrained Atmosphere in the hero. Citizen Account remains calm and task-focused; Ministry Briefcase remains Data-oriented. These are expressions of one Botswana Civic Modernism system, not separate brands.
- The landing page's purpose is immediate public-service orientation: help people identify their need, find Ministry information, understand what to prepare and identify the next step. Public browsing and search never require sign-in.
- Use an editorial masthead, confident serif display typography, readable sans-serif interface text, warm paper, institutional ink, accessible Ministry blue, precise borders and restrained depth. Maintain strong contrast, 14px+ body/control text and 12px+ supporting metadata.
- The hero must establish a distinctive Ministry identity without becoming a decorative billboard. Keep the question-led headline and service search as the primary action. At common mobile widths, search must remain immediately discoverable and must not be pushed below a tall visual.
- Use approved, authentic Botswana civic photography only when rights and context are clear. Until approved photography exists, use deliberate abstract civic geometry/illustration. Never fabricate Ministry buildings, staff, ceremonies, government seals, coat of arms, flags, endorsements or documentary-looking scenes. Abstract art must not imply it is a photograph or official emblem.
- Common tasks are a secondary navigation layer below the hero, presented as a consistent, scannable task group. Each shortcut must filter the real Ministry directory and preserve the existing service journey.
- Employment information is a distinct supporting band, not nested inside the hero or competing with service search. External job links must remain clearly identified and open safely.
- Preserve the page sequence: Ministry masthead → question-led editorial hero and service search → common task shortcuts → employment information → searchable/filterable service directory → institutional footer. Do not add duplicate navigation, invented metrics or a second hero.
- The service directory remains the content destination and source for enquiries. Do not replace it with static mock cards or duplicate the catalogue. Preserve category filtering, live search result feedback, no-results recovery and enquiry-start behavior.

### Interaction and motion
- Micro-interactions communicate affordance and feedback: restrained hover/focus/pressed states on controls, clear selected states for real filters, and short transitions on interactive surfaces. Target roughly 150–220ms for small UI transitions; never delay task completion.
- No autoplay video/audio, animated intro, animated headline/logo, continuous floating elements, scroll-jacking or decorative parallax on the public landing page.
- Respect prefers-reduced-motion; tasks and service discovery must remain usable with motion disabled, keyboard-only input and touch.
- Focus indicators must be visible and not clipped. Never rely on hover or colour alone to communicate an action or selected state.
- Decorative geometry must be hidden from assistive technology; meaningful labels, controls and result counts remain semantic and announced appropriately.

### Research and acceptance discipline
- Use W3C WCAG 2.2 and reduced-motion guidance, GOV.UK Design System and USWDS accessibility/design principles, Digital.gov visual design guidance, and Nielsen Norman Group homepage/visual design guidance as practical references. Industry trend reports may inspire experiments but do not outrank accessibility, user evidence, performance or service clarity.
- Treat cognitive load, recognition over recall, visual hierarchy, Fitts's law, Gestalt grouping and aesthetic-usability as design lenses/hypotheses—not proof of improved outcomes. Validate the complete task, not just a screenshot.
- Review at narrow mobile (320–390px), common mobile (390–430px), tablet and desktop widths. Check wrapping, search visibility, touch targets, focus, contrast, reduced motion, directory filtering, no-results recovery and enquiry start.
- Verify real browser rendering and interactions against the exact commit. Source review and a successful build are not visual QA. Record untested viewport/device/browser honestly.
- Keep this scope to the public landing page and Ministry-scoped stylesheet unless separately approved. Do not modify Citizen Account, Ministry Briefcase, Firebase, security rules, service-worker/PWA installation behavior or business-demo foundations for a landing-page art-direction change.


## Citizen Account permanent foundation lock — Step 1 (22 December 2026)
- The standalone Ministry Citizen Account at `src/app/account/page.tsx`, served at `/account`, is a permanent product surface. Never remove it, blank it, replace it with a generic inherited account, or redirect it to the homepage/internal view.
- Homepage Ministry category/service-card entry must route to `/account?topic=<encoded topic>`. Preserve the citizen-selected topic through that navigation.
- The current standalone page is the recovery baseline: Ministry identity, Google sign-in when needed, topic selection, account enquiry history via the Ministry citizen-cloud loader, honest empty/error states and the identity/eligibility caveat. Do not regress these while refining the shared journey.
- `src/app/AccountWorkspace.tsx` is a shared inherited workspace component with Ministry-specific conditional rendering. It is not permission to replace the standalone route. Any future unification must retain `/account` as a stable entry point and prove parity before removing duplicate UI; until then, keep the standalone route intact.
- Run `npm run verify:citizen-account` after any change touching account routing, the Citizen Account page, homepage entry points or shared account workspace. This source guard checks the standalone page and topic-aware homepage route; it is not a substitute for browser QA.
- Acceptance for Step 1: `/account` renders the standalone Citizen Account; homepage topic cards reach it with the topic query intact; signed-out/sign-in, signed-in enquiry loading, empty and error states remain present. Verify rendered mobile and desktop behavior before claiming QA.


## Citizen Account service-directory integration — Step 2 (22 December 2026)
- The Citizen Account's service browsing must use the actual Ministry catalogue from `src/lib/ministry-preset.ts`, filtered to active services; do not maintain a parallel hard-coded service list.
- The four Citizen Account topics map to catalogue industry groups. Citizenship selects the citizenship service specifically; Immigration & permits excludes that citizenship entry. Work & employment includes Employment Services and Labour & Workplace.
- Within `/account`, citizens can search the active services by name/description, see a truthful no-results recovery state, open a service detail view and return to the selected topic. The homepage topic query is preserved as the initial topic.
- Step 2 is directory browsing/search and service selection context only. Detailed enquiry form editing, submission, confirmation and account-history enhancements remain subsequent steps; do not imply that selecting a service submits an enquiry.
- Extend and run `npm run verify:citizen-account` after changes to this directory integration. Source guard is not a substitute for actual mobile/desktop browser QA.


## Citizen Account current enquiry refinement — Step 3 (22 December 2026)
- After a citizen selects a catalogue service in the permanent standalone `/account` page, the current enquiry section must retain the selected service name/category and present editable enquiry details: full name, email, optional phone, preferred language (English/Setswana), and message.
- Persist drafts in browser-local storage, keyed by selected service ID. Changing topics/services or leaving and returning must not silently discard the citizen's entered details. Storage failure must not crash the account surface.
- Provide a review summary with explicit Edit details and Continue progression. Continue advances the draft to a ready-for-next-step state; it is not submission. Clearly state that sign-in, secure submission, and acknowledgement are not yet connected until Step 4.
- Do not fabricate request references, status, acknowledgement, or backend storage. Do not modify the permanent Citizen Account route or replace it with AccountWorkspace.
- Extend `npm run verify:citizen-account` for the enquiry draft/review progression. Source guard does not replace rendered mobile/desktop QA, including draft persistence across refresh.


## Citizen Account visual refinement — Botswana Civic Modernism (approved 23 December 2026)

The product owner approved a focused visual refinement of the standalone Citizen Account before Step 4 (secure submission) and Step 5 (real enquiry history) are considered ready for QA. Implement the design below and preserve the accepted Step 1–3 behavior.

### Visual direction: “Botswana Civic Modernism — Citizen Service Hub”
- The Citizen Account must feel like a finished, premium, calm, confident, human and modern public-service app—not a basic page of links/forms and not a business customer account with Ministry branding.
- Carry the same maturity, completeness and interaction polish as the Iteration 13-derived customer account references (including The Plug and Luvie’s Foods), while remaining distinctly Ministry/citizen-facing.
- Art direction: warm paper/ivory surfaces, institutional navy/ink, accessible Ministry blue, restrained blue-grey borders and subtle depth; confident editorial serif display typography paired with readable sans-serif interface typography. Use deliberate abstract civic geometry/atmosphere where an approved authentic asset is unavailable. Never fabricate official seals, coat of arms, flags, buildings, staff, endorsements or documentary imagery.
- Opening view: refined Ministry identity/masthead; editorial welcome (“Your Ministry. Your services. Your account.” or equivalent); concise plain-language purpose; integrated, clear Google sign-in panel; visible separation between public service browsing and private enquiry access.
- Signed-in view: personal welcome using authenticated profile data only; clearly grouped quick actions; current/continue enquiry and drafts where truthful; real enquiry activity/status only; updates only when actually recorded. Never invent counts, statuses, notifications, acknowledgements, references or telemetry.
- Service discovery: visually recognisable topic/category cards with restrained meaningful iconography, plain-language explanation and clear selected states. Search and service details must use the actual active Ministry catalogue and preserve existing topic mappings, service selection and enquiry path.
- Enquiry journey: cohesive guided form/review layout, visible selected service/context, legible fields, helpful labels, progress cues only for real stages, and easy back/edit recovery. Preserve the current local draft persistence and Steps 1–3 stage semantics. “Ready” is not “submitted.”
- Finish: responsive mobile-first layout and desktop composition; appropriate account navigation; consistent surfaces/radii/spacing; polished empty/loading/error/success states; clear focus/pressed/selected states; restrained 150–220ms transitions; reduced-motion support; accessible contrast; body/control text normally >=14px, metadata >=12px; touch targets around 44px; keyboard and semantic accessibility.
- Do not import business storefront/rewards/receipts/business messages, pricing, business onboarding, or generic AccountWorkspace. Ministry account terminology remains services, enquiries, requests and updates. No unrelated homepage, Briefcase, Firebase/rules, PWA/service-worker or shared Iteration 13 foundation changes in this visual scope.

### Research lenses and validation
- Use WCAG 2.2, GOV.UK Design System, USWDS, Digital.gov and Nielsen Norman Group guidance as practical references. Recognition-over-recall, progressive disclosure, cognitive-load reduction, visual hierarchy, Gestalt grouping and Fitts’s law are design lenses—not claims of measured outcomes.
- Verify the complete citizen task at 320–390px, 390–430px, tablet and desktop widths: sign-in panel, category selection, search/no-results recovery, service detail, draft entry, review/edit/continue, account empty/error/loading and signed-in history. Check keyboard/focus, contrast, touch targets, reduced motion and no overflow.
- Source guards and build checks are not visual QA. Report browser/device rendering and interactions only when actually tested. Keep this scope to the standalone /account presentation and its account-scoped stylesheet, unless the owner separately approves otherwise.


## Citizen Account workspace correction — 26 December 2026

The approved Citizen Account model is now documented in docs/CITIZEN-ACCOUNT-WORKSPACE.md. This document supersedes the 23 December visual-refinement requirement that made the service catalogue the opening view. The standalone /account default must be the personal Overview workspace, with Overview / My services / Activity / Profile navigation. Keep the public homepage as the discovery entry point; Citizen Account is the returning citizen's place to continue.

Preserve Steps 1–3 and the existing Google authentication and cloud enquiry-history loader. The directory remains accessible under My services, sourced from the active Ministry preset catalogue. Local drafts and locally saved services must be labelled as such; only cloud records returned for the signed-in user count as submitted enquiries. Do not invent appointment, notification, queue, status or identity-verification data. Follow docs/CITIZEN-ACCOUNT-WORKSPACE.md for the detailed data rules, interaction contract and acceptance criteria.


## Current execution handoff — 26 December 2026

The active next workstream is finishing and owner-QA'ing the Ministry Briefcase before any additional Citizen Account feature implementation. Read `docs/ADMIN-BRIEFCASE-AND-CITIZEN-BACKLOG.md` at the start of every future session. It contains the Received → Reviewing → Accepted lifecycle contract, Admin acceptance checklist, security expectations and deferred Citizen Account tasks (request deletion/withdrawal, notifications, News Centre likes/comments/moderation, and offline Khoi Safari/Botswana heritage). Do not ask the owner to QA until exact-commit CI/build and deployment checks are green and staff workflows have been tested. Do not claim a stored response sends a notification.


### Current Admin handoff state — 26 December 2026
- Admin Briefcase implementation is still in progress and is **not ready for owner QA**. See `docs/ADMIN-BRIEFCASE-AND-CITIZEN-BACKLOG.md` for exact blockers and acceptance checks.
- Shared operations-word / temporary owner login is disabled. Staff must be individually provisioned by Firebase Auth UID in `admins/{uid}`; legacy temporary UID is explicitly rejected.
- Staff enquiry statuses and response saving are implemented in the UI, but responses do not yet notify or display in Citizen Account.
- Service management is not end-to-end: /account still uses the static Ministry preset while the staff editor writes `ministryServices`. Integrate this before owner QA.
- Check latest GitHub Actions and Vercel against current main SHA at the start of each future session. No QA claim while checks/deployment are pending.


### Service catalogue integration update — 26 December 2026
- `/account` My services now merges the static Ministry preset with Firestore `ministryServices` entries written by the Briefcase. Published/active records are shown; draft/archived/inactive records are excluded. If Firestore is unavailable, the bundled catalogue remains available.
- `firestore.rules` now allows public reads of the Ministry service catalogue (public guidance only); writes remain admin-only. Deploy this rules file to the Ministry Firebase project before live QA. Verify the public homepage separately; the new merge is currently scoped to `/account`.


### Citizen homepage concise redesign + newsroom alerts — 27 December 2026
- Homepage order is: masthead → optional urgent/informational announcement strip → compact editorial Ministry News feature → four citizen-recognition category cards → service search and catalogue.
- Ministry News is placed near the top so citizens see updates promptly, but remains a restrained single-story feature rather than a large feed; service discovery remains the main task.
- News Desk can flag a published article as an informational or urgent homepage alert with optional expiry. Citizen dismissal is browser-local; unpublishing or expiry removes it for everyone. No sample alerts are rendered.
- Compact sticky header retains direct Citizen Account icon navigation. Verify exact commit CI, live deployment and mobile behavior before owner QA.


## Ministry Briefcase design and demo-access direction — 27 December 2026

The product-owner-approved visual, information-architecture, cross-surface integration and demo-access contract is documented in [docs/MINISTRY-BRIEFCASE-DESIGN-DIRECTION.md](./docs/MINISTRY-BRIEFCASE-DESIGN-DIRECTION.md). Read it before any further Briefcase redesign or demo/Firebase work. It supersedes older notes that require Google sign-in as the only immediate demonstration path. Demo access must be operational using isolated synthetic demo data; it must not gain access to genuine citizen or staff records. Do not grant blanket public Firestore access. The future approved staff identity provider remains replaceable behind the staff access boundary.


## Current continuation checkpoint — 28 December 2026

Before continuing Ministry OS work, read [docs/SESSION-HANDOFF-2026-12-28.md](docs/SESSION-HANDOFF-2026-12-28.md) and [docs/PWA-MINISTRY-OFFLINE-ASSESSMENT.md](docs/PWA-MINISTRY-OFFLINE-ASSESSMENT.md). These record the current `main` checkpoint, passing CI runs, actual notification implementation gaps, separate Citizen Account/admin/News offline boundaries, PurePress/BoardSignal comparison and outstanding QA. They supersede older status/checkpoint statements in historical handoff sections; they do not change the ordered work or authorise unrelated changes.


## Adapted Ministry Briefcase operations roadmap — 28 December 2026

The product owner explicitly directed adapting relevant MediCour Owner Briefcase capabilities into the existing Ministry OS roadmap. Read [docs/MINISTRY-BRIEFCASE-ADAPTED-OPERATIONS-ROADMAP.md](./docs/MINISTRY-BRIEFCASE-ADAPTED-OPERATIONS-ROADMAP.md) alongside the existing Admin Briefcase backlog and session handoff. It extends (does not replace or reorder) the current Ministry Briefcase baseline: Overview, Citizen enquiries, Service directory and Newsroom. It specifies Ministry adaptations for processing-fee financial records, staff identity/sign-in/shifts, shared department/service availability shown consistently in admin and citizen/public landing journeys, staff/citizen notifications, and role-aware real operational insights. Use protected shared records and truthful evidence; no copied local MediCour demo data or invented metrics. The existing mandatory owner-directed work order and QA gates remain authoritative. Inspect current source/schema/rules/deployment and implement one scoped layer at a time.
