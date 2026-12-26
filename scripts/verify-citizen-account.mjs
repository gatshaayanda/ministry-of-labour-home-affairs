import { readFileSync } from "node:fs";

const account = readFileSync("src/app/account/page.tsx", "utf8");
const homepage = readFileSync("src/app/page.tsx", "utf8");
const requiredAccountMarkers = [
  'export default function CitizenAccountPage',
  'import "./citizen-account.css";',
  'const CITIZEN_DRAFTS_KEY = "ministry:citizen-enquiry-drafts:v1"',
  'const CITIZEN_SAVED_SERVICES_KEY = "ministry:citizen-saved-services:v1"',
  'type AccountSection = "overview"|"services"|"activity"|"profile"',
  'label:"Overview"',
  'label:"My services"',
  'label:"Activity"',
  'label:"Profile"',
  'Your Ministry account.',
  'Continue your journey',
  'MINISTRY ENQUIRIES',
  'SAVED DRAFTS',
  'SAVED SERVICES',
  'MINISTRY SERVICE DIRECTORY',
  'MINISTRY_PRESET.data.services.filter(service=>service.active)',
  'setSelectedServiceId(service.id)',
  'Search Ministry services',
  'CURRENT ENQUIRY · STEP 1 OF 3',
  'Review enquiry →',
  'Edit details',
  'Continue →',
  'enquiryStage==="ready"',
  'loadMyMinistryRequests',
  'Sign in with Google',
  'Your enquiry drafts',
  'Your account details',
  'It does not verify legal identity',
];
for (const marker of requiredAccountMarkers) {
  if (!account.includes(marker)) {
    console.error("Citizen Account verification failed: missing account marker: " + marker);
    process.exit(1);
  }
}
if (/\bredirect\s*\(/.test(account)) {
  console.error("Citizen Account verification failed: /account must remain a standalone page, not a redirect.");
  process.exit(1);
}
if (!homepage.includes('window.location.assign("/account?topic=" + encodeURIComponent(category))')) {
  console.error("Citizen Account verification failed: homepage category cards must route to /account with the selected topic.");
  process.exit(1);
}
if (!homepage.includes('setIdentityComplete(true);') || !homepage.includes('const saved = isMinistryWorkspace ? null : window.localStorage.getItem(getStorageKey(STORAGE_KEY));')) {
  console.error("Ministry homepage verification failed: the Ministry preset must bypass the legacy business identity gate and legacy browser demo hydration.");
  process.exit(1);
}
if (!homepage.includes('services: (MINISTRY_PRESET as SharedExample).data.services') || !homepage.includes('orders: []')) {
  console.error("Ministry homepage verification failed: the public preset catalogue must load without inheriting local business demo orders.");
  process.exit(1);
}
if (homepage.includes("Preparing your business identity")) {
  console.error("Ministry homepage verification failed: the legacy business identity loading screen must not be rendered.");
  process.exit(1);
}
console.log("Citizen Account verified: standalone Overview workspace, saved services, truthful activity, topic-aware directory, and preserved enquiry draft/review flow.");
