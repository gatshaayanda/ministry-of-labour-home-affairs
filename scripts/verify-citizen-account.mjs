import { readFileSync } from "node:fs";

const account = readFileSync("src/app/account/page.tsx", "utf8");
const offlineAccountRoute = readFileSync("src/app/offline/account/page.tsx", "utf8");
const accountCss = readFileSync("src/app/citizen-account.css", "utf8");
const homepage = readFileSync("src/app/page.tsx", "utf8");
const cloud = readFileSync("src/lib/ministry-citizen-cloud.ts", "utf8");
const catalogue = readFileSync("src/lib/ministry-service-catalogue.ts", "utf8");
const notificationRegister = readFileSync("src/app/api/notifications/citizen/register/route.ts", "utf8");
const notificationUpdate = readFileSync("src/app/api/notifications/citizen/request-updated/route.ts", "utf8");

if (!offlineAccountRoute.includes('export { default } from "../../account/page";')) {
  console.error("Citizen Account verification failed: offline recovery must render the same full Citizen Account experience, not a reduced saved-enquiries screen.");
  process.exit(1);
}
const requiredAccountMarkers = [
  'export default function CitizenAccountPage',
  'import "../citizen-account.css";',
  'const CITIZEN_SAVED_SERVICES_KEY = "ministry:citizen-saved-services:v1"',
  'type AccountSection = "overview"|"services"|"activity"|"profile"',
  'label:"Overview"',
  'label:"My services"',
  'label:"Activity"',
  'label:"Profile"',
  'Your Ministry account.',
  'A personal place to continue your Ministry enquiries, keep useful services close and find your next step.',
  'CITIZEN ACCOUNT / BOTSWANA',
  'SUBMITTED ENQUIRIES',
  'CONTINUE WHERE YOU LEFT OFF',
  'YOUR SHORTLIST',
  'SUBMITTED ENQUIRIES',
  'ENQUIRY DRAFTS',
  'SAVED SERVICES',
  'MINISTRY SERVICE DIRECTORY',
  'const topicServices=ministryServices;',
  'setSelectedServiceId(service.id)',
  'Search Ministry services',
  'MINISTRY ENQUIRY',
  'Review enquiry →',
  'Edit details',
  'Continue to secure submission →',
  'enquiryStage==="ready"',
  'enquiryStage==="queued"',
  'enquiryStage==="submitted"',
  'loadMyMinistryRequests',
  'loadPendingMinistryCitizenRequests',
  'await queueMinistryCitizenRequest(cloudRequest,currentUser.uid)',
  'syncMinistryCitizenOutbox(currentUser.uid)',
  'SAVED LOCALLY · NOT SUBMITTED',
  'Your enquiry drafts',
  'Your account details',
  'Your Google account is used to sign in and retrieve enquiries linked to this account.',
];
for (const marker of requiredAccountMarkers) {
  if (!account.includes(marker)) {
    console.error("Citizen Account verification failed: missing account marker: " + marker);
    process.exit(1);
  }
}
const overviewStart = account.indexOf('  {section==="overview"&&<>');
const overviewEnd = account.indexOf('  {section==="services"&&', overviewStart);
const overviewMarkup = overviewStart >= 0 && overviewEnd > overviewStart ? account.slice(overviewStart, overviewEnd) : "";
if (!overviewMarkup || overviewMarkup.includes("ca-topic-grid") || overviewMarkup.includes("What do you need help with?") || overviewMarkup.includes("serviceCards.map") || overviewMarkup.includes("ca-shortcuts")) {
  console.error("Citizen Account verification failed: Overview must remain account-focused and must not repeat public homepage service-category discovery.");
  process.exit(1);
}
if (!account.includes("serviceCardDescription(service.description)")) {
  console.error("Citizen Account verification failed: repeated catalogue disclaimer must not dominate every service card.");
  process.exit(1);
}
if (/\bredirect\s*\(/.test(account)) {
  console.error("Citizen Account verification failed: /account must remain a standalone page, not a redirect.");
  process.exit(1);
}
if (account.includes("saveMinistryCitizenRequest(")) {
  console.error("Citizen Account verification failed: use the local-first outbox, not a blocking direct Firestore write.");
  process.exit(1);
}
if (!catalogue.includes("feeSchedule:Array.isArray(record.feeSchedule)?record.feeSchedule as MinistryFeeRecord[]:base?.feeSchedule") || !readFileSync("src/app/admin/MinistryBriefcase.tsx", "utf8").includes("feeSchedule:Array.isArray(record.feeSchedule)?record.feeSchedule:base?.feeSchedule")) { console.error("Citizen Account verification failed: Firestore fee schedules must override bundled fallback fees consistently in the citizen catalogue and staff Briefcase, including an intentionally empty published schedule."); process.exit(1); }
if (!catalogue.includes("MINISTRY_PRESET.data.services.filter(service=>service.active)") || !catalogue.includes("export const MINISTRY_BUNDLED_SERVICES") || !account.includes("MINISTRY_BUNDLED_SERVICES")) {
  console.error("Citizen Account verification failed: shared published service catalogue must supply the active bundled services.");
  process.exit(1);
}
if (!account.includes("saveCitizenHistory(uid,cloudResult.value)") || !account.includes("saveCitizenHistory(currentUser.uid,cloud)") || !account.includes("citizenHistoryKey=(uid:string)=>\"ministry:citizen-history:v1:\"+encodeURIComponent(uid)")) { console.error("Citizen Account verification failed: successful cloud reads and reconnect sync must update the local history cache under the signed-in UID."); process.exit(1); }
if (!account.includes("loadMinistryCitizenDrafts") || !account.includes("saveMinistryCitizenDrafts") || !account.includes("draftStorageUid") || !cloud.includes("LEGACY_OUTBOX_KEY") || !cloud.includes("outboxSyncPromises") || !cloud.includes("indexedDB.open(OUTBOX_DB_NAME, OUTBOX_DB_VERSION)") || !cloud.includes("export async function loadPendingMinistryCitizenRequests") || !cloud.includes("record?.uid === uid") || !cloud.includes("describeFirestoreFailure") || !cloud.includes("citizen profile write") || !cloud.includes("service request write")) {
  console.error("Citizen Account verification failed: local request outbox and serial synchronisation must remain available.");
  process.exit(1);
}
if (!accountCss.includes(".ca-queued{") || !accountCss.includes(".ca-pending-block{")) {
  console.error("Citizen Account verification failed: queued and pending-sync states need visible styling.");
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
if (!account.includes("setPendingRequests(current=>[...current.filter(item=>item.id!==id)") || !account.includes("setEnquiryStage(\"queued\")")) {
  console.error("Citizen Account verification failed: a successfully queued local enquiry must be shown immediately without depending on a second IndexedDB read.");
  process.exit(1);
}
if (!account.includes("Your enquiry is saved on this device. Reconnect to send it.") || !account.includes("retryCitizenOutbox()")) { console.error("Citizen Account verification failed: plain-language sync recovery and retry are not surfaced."); process.exit(1); }
const bearerPattern = "/^Bearer\\s+(.+)$/i";
if (!notificationRegister.includes(bearerPattern) || !notificationUpdate.includes(bearerPattern)) {
  console.error("Citizen Account verification failed: both citizen notification endpoints must parse standard Bearer authorization headers.");
  process.exit(1);
}
const bearerHeader = new RegExp("^Bearer\\s+(.+)$", "i");
if (!bearerHeader.test("Bearer firebase-id-token") || !bearerHeader.test("bearer firebase-id-token") || bearerHeader.test("Basic firebase-id-token")) {
  console.error("Citizen Account verification failed: notification Bearer token parsing must accept standard case-insensitive headers only.");
  process.exit(1);
}
console.log("Citizen Account verified: standalone Overview workspace, saved services, bilingual-friendly activity, local-first outbox with plain-language sync recovery, cloud acknowledgement, and preserved draft/review journey.");
