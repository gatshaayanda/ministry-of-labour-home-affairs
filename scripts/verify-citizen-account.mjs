import { readFileSync } from "node:fs";

const account = readFileSync("src/app/account/page.tsx", "utf8");
const homepage = readFileSync("src/app/page.tsx", "utf8");

const requiredAccountMarkers = [
  'export default function CitizenAccountPage',
  'Your Ministry. Your services. Your account.',
  'import "./citizen-account.css";',
  'Sign in with Google',
  'Your enquiries',
  'loadMyMinistryRequests',
  'MINISTRY_PRESET.data.services.filter(service=>service.active)',
  'setSelectedServiceId(service.id)',
  'Search Ministry services',
  'CURRENT ENQUIRY',
  'CITIZEN_DRAFTS_KEY = "ministry:citizen-enquiry-drafts:v1"',
  'Review enquiry →',
  'Edit details',
  'Continue →',
  'enquiryStage==="ready"',
];
for (const marker of requiredAccountMarkers) {
  if (!account.includes(marker)) {
    console.error(`Citizen Account verification failed: missing account marker: ${marker}`);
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
console.log("Ministry homepage and Citizen Account verified: standalone route, topic-aware homepage routing, and connected directory browsing/selection, and persisted enquiry review/continue draft are present.");
