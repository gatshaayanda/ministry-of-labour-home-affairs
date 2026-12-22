import { readFileSync } from "node:fs";

const account = readFileSync("src/app/account/page.tsx", "utf8");
const homepage = readFileSync("src/app/page.tsx", "utf8");

const requiredAccountMarkers = [
  'export default function CitizenAccountPage',
  'Citizen account',
  'Sign in with Google',
  'Your enquiries',
  'loadMyMinistryRequests',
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
console.log("Citizen Account foundation verified: standalone /account page and homepage topic routing are present.");
