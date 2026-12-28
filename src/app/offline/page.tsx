"use client";

import Link from "next/link";
import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";

export default function OfflinePage() {
  const [language] = useMinistryLanguage();
  return <MinistryTranslationBoundary language={language}>
    <main className="orderPage">
      <div className="orderWrap">
        <div className="orderHeader">
          <Link href="/" className="logo"><span className="logoMark">BW</span><span>Ministry OS</span></Link>
          <MinistryLanguageToggle/>
        </div>
        <section className="orderCard confirm" aria-labelledby="offline-title">
          <div className="confirmIcon" aria-hidden="true">📶</div>
          <span className="kicker">Offline mode</span>
          <h1 id="offline-title">Ministry OS is still here.</h1>
          <p>Some Ministry service information and pages you have previously opened may remain available on this device while you are offline.</p>
          <p>Your saved enquiries remain on this device and will be sent when you reconnect. If you are not signed in, reconnect first to sign in before sending. Any enquiry draft saved on this device will remain available for you to continue.</p>
          <p>Reconnect to refresh service information and resume Citizen Account activity.</p>
          <p><strong>Before going offline:</strong> open Ministry OS while connected and visit the services you may need.</p>
          <div className="actions centered">
            <Link className="button buttonPrimary" href="/">Browse cached services</Link>
            <Link className="button buttonLight" href="/offline/account">View saved enquiries</Link>
            <Link className="button buttonLight" href="/account">Open Citizen Account</Link>
            <button className="button buttonLight" type="button" onClick={()=>window.location.reload()}>Refresh</button>
          </div>
        </section>
      </div>
    </main>
  </MinistryTranslationBoundary>;
}
