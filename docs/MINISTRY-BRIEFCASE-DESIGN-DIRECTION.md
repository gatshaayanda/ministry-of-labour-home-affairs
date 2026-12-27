# Ministry OS — Ministry Briefcase Design & Demonstration Direction

**Status:** Product-owner approved direction  
**Recorded:** 27 December 2026  
**Applies to:** Public Ministry website, standalone Citizen Account and Ministry Briefcase  
**Implementation status:** Direction documented; implementation and live QA remain outstanding.

## 1. Product direction

Build one coherent Ministry service and operations experience with three connected surfaces:

1. **Public Ministry website** — the public front door for discovering services, understanding requirements and reading Ministry information.
2. **Citizen Account** — the citizen's private workspace for their profile, enquiries, status and staff responses, plus relevant published Ministry information.
3. **Ministry Briefcase** — the staff workspace for handling citizen enquiries, maintaining the public service directory and managing Ministry publications.

These are not three unrelated websites. They are different role-based views of the same Ministry service system. Share the Ministry identity, typography, colour roles, component language, terminology, service taxonomy and authoritative records wherever appropriate.

The product should complement existing national government platforms and authorised processes. Do not imply official Ministry approval, procurement, endorsement or replacement of existing government systems.

## 2. Briefcase visual direction

**Dominant genre: Data. Secondary expression: Quiet, with restrained Civic Editorial continuity.**

The Briefcase is an operational workspace, not a promotional landing page or generic analytics template.

- Retain the existing Ministry identity and current public-facing visual language.
- Use the established Ministry palette: Ministry navy/ink, blue, white and cool neutral surfaces. Preserve strong contrast and readable black/navy-on-white or white-on-navy text.
- Use clear typographic hierarchy, compact but breathable information grouping, consistent borders, purposeful whitespace and restrained elevation.
- Prefer meaningful status labels, tables/lists, timelines and actionable work queues over decorative cards and oversized dashboard ornament.
- Use one coherent icon family and consistent button, input, badge and navigation treatments.
- Avoid low-contrast text, unnecessary hero sections, decorative charts without operational value, excessive nested cards and clutter.
- Design mobile-first for narrow phones while retaining a capable desktop staff workspace. Do not let mobile navigation or fixed footers obscure work.
- The public website and Citizen Account retain their citizen-first editorial/service-discovery character; the Briefcase can be denser because staff tasks require it, but it must still look like the same Ministry product.

## 3. Briefcase information architecture

The main work areas are:

1. **Overview** — current workload, outstanding priorities, recent enquiries and concise operational status.
2. **Citizen enquiries** — searchable/filterable register, request details, lifecycle, staff response and relevant history.
3. **Service directory** — create, edit, publish, unpublish and archive public service information.
4. **Newsroom** — draft, edit, publish and unpublish articles and announcements.

Use a shared Briefcase application shell across these areas. Desktop may use a compact persistent sidebar; mobile should use a compact header and accessible navigation. The public Ministry site remains one clear route away.

The overview must distinguish loading, successful empty results, partial availability and permission/connection failures. Never replace an error with fabricated zero counts or invented activity.

## 4. Cross-surface data and behavior contracts

The three surfaces must tell the same story about the same authoritative records.

| Staff action | Expected citizen/public outcome |
|---|---|
| Publish or edit a service | Matching public directory and Citizen Account catalogue reflect the published service |
| Archive/unpublish a service | It is no longer presented as an active public service, while historical enquiries retain their original service context |
| Receive an enquiry | It appears in the staff register and the submitting citizen's account |
| Change enquiry status | The same status is reflected in the citizen's account |
| Save a staff response | The response is available to the relevant citizen in their own account |
| Publish an article/announcement | Published content appears in the public newsroom and relevant citizen-facing surfaces |

A response saved in Firestore is not proof that a citizen notification was delivered. Do not claim email, push or other notification delivery until a real delivery path and its outcome are implemented and verified.

Use existing Ministry collections and data contracts where they are fit for purpose. Preserve citizen ownership and staff authorization. Do not silently migrate, delete or fabricate real citizen records.

## 5. Demonstration access and Firebase security decision

The product owner explicitly wants the existing **Demo access** path to be usable for demonstrating the Briefcase now, without requiring the final government-approved staff identity provider to have been selected.

### Approved product behavior

- Demo access must open a fully usable Briefcase demonstration: overview, enquiry workflow, service management and newsroom management.
- Demo mode must not get trapped on Firestore permission errors or pretend that protected live Ministry records were loaded.
- Demo mode must be visibly and consistently identified as **DEMO**. Demo records and actions must be distinguishable from real citizen/Ministry records.
- Demo operations must persist sufficiently for a convincing demonstration and refresh/revisit testing.
- The app must retain a clear future seam for replacing demo entry with the staff authentication and authorization method approved by the Ministry. That method could be Google sign-in or another approved identity provider.

### Firebase rules: bounded demo access, not blanket public access

The owner is open to loosening Firebase rules to make the demo work. This authorizes a narrowly scoped demo-access implementation; it is **not** an instruction to expose all existing production collections.

Preferred implementation order:

1. Inspect the actual demo gate, Firebase client initialization, current collection queries and deployed-vs-repository rules.
2. Keep genuine citizen and staff collections protected, including `citizens`, `serviceRequests`, `appointments`, `queueEntries`, `staffTasks`, `referrals`, `auditLogs`, `citizenNotifications` and `admins`.
3. Give demo mode its own explicitly named demo collections or a comparably isolated demo data namespace, containing synthetic records only. Do not copy real citizen data into it.
4. Permit the intended demo operations only on that demo namespace. If a public demo credential or app-level demo flag is used, assume it is discoverable and cannot itself be treated as a security boundary.
5. If Firestore rules cannot securely distinguish demo mode from arbitrary unauthenticated clients, use Firebase Anonymous Authentication with a constrained demo role/claim or use a separate demo Firebase project. Do not rely on a client-side password, hidden route or local boolean to authorize writes.
6. Never grant unauthenticated read/write access to real citizen collections, `admins`, or all documents through a catch-all rule.
7. Make the UI and data layer explicit about the current mode: demo data is demo data; live staff data requires the approved authorized identity.
8. Document any temporary rules relaxation, the exact demo collections/actions it permits, its risks and the removal/switchover steps. Verify repository rules and deployed Firebase rules separately.

A separate demo dataset is the default recommendation. If a minimal authenticated demo identity can securely authorize only demo collections, use that. A separate demo Firebase project is preferable if isolation cannot be demonstrated within the existing project.

### Future official authentication

Do not hardwire the Briefcase business logic to Google as the only possible staff identity. Keep authentication/authorization behind a clear staff access boundary so an approved provider can later replace demo entry without rewriting enquiry, service or newsroom workflows. Staff roles must be checked at the trusted security boundary, not inferred from a visible client-side screen state.

## 6. Existing infrastructure to preserve

The project already has a configured Firebase project, Firestore collections and rules. Treat those as the starting point; do not recreate the database or replace its configuration.

Preserve and inspect before changing:

- Existing Firebase project configuration and Auth setup.
- Existing Firestore collection schemas and security rules.
- Citizen ownership and staff authorization contracts.
- Ministry service catalogue loader and bundled fallback.
- Existing PWA install, service-worker, offline and resynchronization behavior.
- Existing public homepage, Citizen Account and newsroom routes.

Do not weaken production rules as a shortcut for a demo permission error. Do not alter unrelated public journeys or PWA behavior during the Briefcase redesign.

## 7. Implementation sequence

1. Inspect current `main`, project instructions, current admin/auth/data code, rules and deployment state.
2. Record the existing design tokens/components and establish the shared Briefcase shell.
3. Implement the overview and enquiry register in the new direction.
4. Make demo access genuinely operational with isolated demo data and narrowly scoped rules/auth.
5. Integrate service management with the same published service catalogue consumed by public and citizen surfaces.
6. Integrate the newsroom with the shared shell and public publication lifecycle.
7. Complete citizen-visible response/status consistency where in scope.
8. Verify mobile and desktop, loading/empty/error/permission states, demo isolation, authorized live access, PWA/offline regression, CI/build and deployment.

Keep changes scoped to the Briefcase and the directly required demo/data integration. Do not redesign unrelated homepage or Citizen Account sections.

## 8. Acceptance criteria

- [ ] Briefcase is recognizably part of the same Ministry product as the public website and Citizen Account.
- [ ] Overview, enquiries, services and newsroom share one coherent shell and work on phone and desktop.
- [ ] Demo access provides working demonstration workflows and persistent synthetic demo records.
- [ ] Demo records are visibly labelled and cannot be mistaken for real citizen submissions.
- [ ] Demo access cannot read or write genuine citizen/staff records.
- [ ] Firestore rules do not grant blanket public access or permit client-side self-promotion to staff.
- [ ] Genuine staff records remain protected until the configured staff identity is authorized.
- [ ] Service publication changes are reflected consistently in public and citizen catalogues.
- [ ] Enquiry status and saved responses are consistent between staff and the corresponding citizen account.
- [ ] Newsroom publication state is consistent between staff and public views.
- [ ] Loading, empty, partial, offline and permission-error states are truthful and recoverable.
- [ ] Existing PWA installation/offline behavior is preserved.
- [ ] Typecheck, lint, build and CI results are inspected; Vercel deployment and real browser/device QA are reported separately.

## 9. Handoff rule for future chats

This document is the product-owner-approved design and demo-access direction for Ministry Briefcase work. Future chats must read it alongside `AGENTS.md`, `docs/ADMIN-BRIEFCASE-AND-CITIZEN-BACKLOG.md`, the Citizen Account workspace contract and the repository's mandatory visual, operational-transparency and change-safety standards.

Where older admin notes require Google sign-in as the only immediate demonstration path, this document supersedes that requirement for the current demo phase. It does not authorize exposing live records. Update this document when the owner changes the direction or when implementation evidence changes the technical choice.
