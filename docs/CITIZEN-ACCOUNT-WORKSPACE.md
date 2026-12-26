# Citizen Account — intended workspace and implementation contract

**This document supersedes the opening-view requirement in the 23 December 2026 visual refinement.** The standalone /account page is a citizen workspace, not a service catalogue with a sign-in card attached.

## Product model

The public Ministry homepage is for discovery. Citizen Account is for continuing and managing a citizen's relationship with Ministry services. A returning citizen should not have to start from the public catalogue again.

The first screen is **Overview**, with four persistent destinations:
- **Overview** — personal welcome, truthful account summary, continue-where-you-left-off, quick access and service-area entry points.
- **My services** — saved services and the active Ministry service directory, with search, category filtering, service detail and the existing enquiry preparation journey.
- **Activity** — actual submitted enquiries retrieved for the authenticated user, plus locally saved drafts clearly labelled as not submitted.
- **Profile** — authenticated Google profile details and a plain explanation of what sign-in does and does not establish.

## Truthful data rules

- Counts are derived from available records. Enquiries count only records returned by loadMyMinistryRequests; drafts count only non-empty local drafts; saved services count only locally saved active catalogue services.
- Do not show appointments, notifications, processing timelines, queue positions, legal identity verification or application statuses unless a real authorised data source supplies them.
- A local draft is not a submitted enquiry. A ready-for-next-step draft is not a submission, acknowledgement or reference.
- Saved services are a local convenience, not a government subscription or application.
- Signed-out users may browse services. Private account activity requires sign-in.
- Google sign-in is an account-access mechanism, not legal identity or eligibility proof.

## Design and interaction

- Retain Botswana Civic Modernism: warm paper, institutional navy/ink, Ministry blue, editorial serif display, readable sans-serif controls, restrained geometry and clear contrast.
- Mobile-first but complete on desktop. Persistent compact account navigation, 44px-class controls, visible keyboard focus, semantic labels, reduced-motion support and natural text wrapping.
- Overview prioritises continuity and the next useful action; service directory is a destination, not the default account landing.
- The service catalogue remains sourced from src/lib/ministry-preset.ts. Preserve topic mappings and the Steps 1–3 form/review/continue draft flow.
- Preserve the standalone route. Do not redirect to or replace it with AccountWorkspace.
- No unrelated homepage, Briefcase, Firebase rules, PWA/service-worker or shared Iteration 13 foundation changes.

## Research basis

- GOV.UK's account work describes continuity and curation across service journeys: https://gds.blog.gov.uk/2021/06/23/gov-uk-accounts-enabling-proactive-personalised-and-joined-up-services/
- GOV.UK Design System recommends evidence-based reusable patterns and task-oriented navigation: https://www.gov.uk/service-manual/design/using-adapting-and-creating-patterns and https://design-system.service.gov.uk/patterns/navigate-a-service/
- These are design references, not a claim that Ministry OS is affiliated with GOV.UK or implements its identity system.

## Acceptance

- Opening /account shows Overview, not the service directory.
- Signed-out and signed-in views both have a clear route to public services; private activity remains protected by sign-in.
- Summary counts are truthful; continue draft resumes the exact service and stored details.
- Saved services survive refresh in the same browser.
- My services preserves all four topic mappings, active catalogue filtering/search, service details and Steps 1–3.
- Activity separates actual submitted cloud records from local unsent drafts.
- Profile displays only authenticated account information and sign-out.
- Existing homepage topic links continue to /account?topic=... and open the corresponding My services category.
- Source verification is not visual QA. Test mobile and desktop rendering and interactions before claiming device/browser QA.


## Citizen Account refinement — personal Overview and focused directory (26 December 2026)

The public Ministry homepage remains the service-discovery entry point. The Citizen Account Overview must not repeat its four category cards, question-led discovery introduction or catalogue-oriented quick links. It is a returning citizen's personal workspace.

- Overview hierarchy: account-focused welcome; truthful counts for submitted enquiries, device-local drafts and locally saved services; resume a useful draft; the citizen's saved-service shortlist; and recent account activity only when real cloud records exist.
- Signed-out Overview: explain private account access and offer Google sign-in without implying that authentication proves legal identity or eligibility. Public service browsing remains available through My services.
- Saved drafts are explicitly device-local and not submitted. Submitted enquiry records are sourced only from the authenticated citizen cloud loader. Never invent statuses, references, appointments, notifications or progress.
- My services is the dedicated catalogue workspace. Keep its active service data, topic mappings, category filters, search, save behavior, service detail and enquiry preparation journey. Catalogue cards should show concise service descriptions; repeated standard guidance disclaimers belong in the service detail context, not appended as visual noise to every directory item.
- This is a scoped UI refinement of the standalone `/account` route and its account stylesheet/verifier. Preserve homepage routes, cloud data/security, authentication, draft persistence, enquiry steps and PWA foundations.
- Acceptance: Overview no longer renders public category cards or repeats “What do you need help with?” discovery copy; Overview changes meaningfully based on actual account data; My services retains full catalogue and search/filter/enquiry behavior; narrow mobile and desktop layouts have no overflow. Source verification/build is not visual QA.


## Citizen enquiry synchronisation diagnostics (26 December 2026)

- Keep the local-first outbox durable; an enquiry is not submitted until its Firestore write succeeds.
- If a citizen profile or service request read/write fails, surface the operation stage, Firebase error code and SDK message in the Citizen Account alert for accurate diagnosis.
- Explicit and online-triggered retries use the same surfaced diagnostic path.
- Do not weaken access-control rules to mask a sync failure. Compare deployed rules and app Firebase project configuration before security changes.
