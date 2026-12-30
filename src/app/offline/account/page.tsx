"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {collection,getDocs,getDocsFromCache,limit,orderBy,query} from "firebase/firestore";
import {auth,db} from "@/lib/firebase/client";
import { onAuthStateChanged } from "firebase/auth";

import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";
import { translateMinistryText } from "@/lib/ministry-i18n";
import { MINISTRY_BUNDLED_SERVICES } from "@/lib/ministry-service-catalogue";
import { discardPendingMinistryCitizenRequest, loadMyMinistryRequests, loadPendingMinistryCitizenRequests, syncMinistryCitizenOutbox, type MinistryCloudRequest, type MinistryRequestInput } from "@/lib/ministry-citizen-cloud";
import { loadMinistryCitizenDrafts, type MinistryCitizenEnquiryDraft } from "@/lib/ministry-citizen-local";

const DEVICE_SAVED_SERVICES_KEY="ministry:citizen-saved-services:v1";
type DeviceDraft=MinistryCitizenEnquiryDraft;
const secondary: React.CSSProperties = { background: "#fff", color: "#202b3c", border: "1px solid #cbd5e1", borderRadius: 10, padding: "10px 13px", fontWeight: 650, cursor: "pointer" };

export default function OfflineCitizenAccountPage() {
  const [language] = useMinistryLanguage();
  const [uid, setUid] = useState<string | null>(null);
  const [pending, setPending] = useState<MinistryRequestInput[]>([]);
  const [history, setHistory] = useState<Array<Omit<MinistryCloudRequest,"status"> & {id:string;status:string;staffResponse?:string}>>([]);
  const [notifications, setNotifications] = useState<Array<{id:string;title:string;body:string;createdAt?:{toDate?:()=>Date}|string}>>([]);
  const [status, setStatus] = useState("Your saved enquiries will appear here when you sign in.");
  const [busy, setBusy] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [deviceDrafts,setDeviceDrafts]=useState<Record<string,DeviceDraft>>({});
  const [savedServiceIds,setSavedServiceIds]=useState<string[]>([]);

  const refresh = useCallback(async (uidToLoad: string, shouldSync = false) => {
    const noticeQuery=query(collection(db,"citizenNotifications",uidToLoad,"items"),orderBy("createdAt","desc"),limit(10));
    const [saved, savedHistory, savedNotifications] = await Promise.all([loadPendingMinistryCitizenRequests(uidToLoad),loadMyMinistryRequests(uidToLoad).catch(()=>[]),getDocs(noticeQuery).catch(()=>getDocsFromCache(noticeQuery)).then(snapshot=>snapshot.docs.map(item=>({id:item.id,...item.data()} as {id:string;title:string;body:string;createdAt?:{toDate?:()=>Date}|string}))).catch(()=>[])]);
    if (auth.currentUser?.uid !== uidToLoad) return;
    setPending(saved);
    setHistory(savedHistory);
    setNotifications(savedNotifications);
    if (!shouldSync || !navigator.onLine || !saved.length) {
      setStatus(saved.length ? "Your saved enquiries are available on this device." : "No enquiries are waiting to be sent from this device.");
      return;
    }
    const result = await syncMinistryCitizenOutbox(uidToLoad);
    const remaining = await loadPendingMinistryCitizenRequests(uidToLoad);
    if (auth.currentUser?.uid !== uidToLoad) return;
    setPending(remaining);
    if (!remaining.length && result.synced > 0 && !result.error) setStatus("Your saved enquiries have been sent. Open Citizen Account to review them.");
    else if (remaining.length) setStatus("Your saved enquiries are still on this device. They will be sent when your connection is ready.");
    else setStatus("No enquiries are waiting to be sent from this device.");
  }, []);

  const retry = useCallback(async () => {
    const activeUid = auth.currentUser?.uid;
    if (!activeUid || auth.currentUser?.isAnonymous || !navigator.onLine) return;
    setBusy(true);
    try {
      await refresh(activeUid, true);
    } catch {
      if (auth.currentUser?.uid === activeUid) setStatus("Your saved enquiries are still on this device. Please try again when your connection is ready.");
    } finally {
      setBusy(false);
    }
  }, [refresh]);

  useEffect(() => {
    try{const raw=localStorage.getItem(DEVICE_SAVED_SERVICES_KEY);const parsed=raw?JSON.parse(raw):[];if(Array.isArray(parsed))setSavedServiceIds(parsed.filter((id):id is string=>typeof id==="string"))}catch{}
    setIsOnline(navigator.onLine);
    const unsubscribe = onAuthStateChanged(auth, current => {
      if (!current || current.isAnonymous) {
        setDeviceDrafts(loadMinistryCitizenDrafts(null));
        setUid(null);
        void loadPendingMinistryCitizenRequests().then(rows=>{setPending(rows);setStatus(rows.length?"Your enquiries are saved on this device and have not been submitted.":"No enquiries are waiting to be sent from this device.")}).catch(()=>setPending([]));
        setHistory([]);
        setNotifications([]);
        setStatus(navigator.onLine
          ? "Sign in with the same Google account used to save your enquiries."
          : "Reconnect and sign in with the same Google account used to save your enquiries.");
        return;
      }
      setUid(current.uid);
      setDeviceDrafts(loadMinistryCitizenDrafts(current.uid,current.email));
      setPending([]);
      setHistory([]);
      setNotifications([]);
      setStatus("Checking your saved enquiries on this device.");
      void refresh(current.uid, navigator.onLine).catch(() => {
        if (auth.currentUser?.uid === current.uid) setStatus("Your saved enquiries are still on this device. Please try again when your connection is ready.");
      });
    });
    const onOnline = () => { setIsOnline(true); void retry(); };
    const onOffline = () => { setIsOnline(false); setStatus("Your saved enquiries remain on this device until you reconnect."); };
    const onVisible = () => { if (document.visibilityState === "visible" && navigator.onLine) void retry(); };
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      unsubscribe();
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh, retry]);

  async function removeSavedEnquiry(id: string) {
    const activeUser=auth.currentUser;
    const activeUid=activeUser&&!activeUser.isAnonymous?activeUser.uid:null;
    if ((activeUid && activeUid !== uid) || (!activeUid && uid)) return;
    const confirmation = language === "tn"
      ? "A o batla go tlosa potso eno e e bolokilweng mo sedirisiweng seno?"
      : "Remove this saved enquiry from this device?";
    if (!window.confirm(confirmation)) return;
    try {
      await discardPendingMinistryCitizenRequest(id,activeUid??undefined);
      const remaining = await loadPendingMinistryCitizenRequests(activeUid??undefined);
      const latestUser=auth.currentUser;
      const latestUid=latestUser&&!latestUser.isAnonymous?latestUser.uid:null;
      if (latestUid !== activeUid) return;
      setPending(remaining);
      setStatus(remaining.length ? "Your saved enquiries are available on this device." : "No enquiries are waiting to be sent from this device.");
    } catch {
      setStatus("Your saved enquiries are still on this device. Please try again when your connection is ready.");
    }
  }

  return <MinistryTranslationBoundary language={language}>
    <main className="orderPage">
      <div className="orderWrap">
        <div className="orderHeader">
          <Link href="/" className="logo"><span className="logoMark">BW</span><span>Ministry OS</span></Link>
          <MinistryLanguageToggle />
        </div>
        <section className="orderCard confirm" aria-labelledby="offline-account-title">
          <div className="confirmIcon" aria-hidden="true">📨</div>
          <span className="kicker">Citizen Account · Offline</span>
          <h1 id="offline-account-title">Saved enquiries</h1>
          <p role="status" aria-live="polite">{status}</p>
          {Object.entries(deviceDrafts).filter(([,draft])=>!!(draft.fullName||draft.email||draft.phone||draft.message)).length>0&&<section style={{marginTop:22,textAlign:"left"}} aria-labelledby="offline-drafts-title"><h2 id="offline-drafts-title">Enquiry drafts saved on this device</h2><p>These drafts have not been submitted to the Ministry. Continue editing when you open Citizen Account.</p><div style={{display:"grid",gap:10}}>{Object.entries(deviceDrafts).filter(([,draft])=>!!(draft.fullName||draft.email||draft.phone||draft.message)).map(([serviceId,draft])=>{const service=MINISTRY_BUNDLED_SERVICES.find(item=>item.id===serviceId);return <article key={serviceId} style={{border:"1px solid #d6deea",borderRadius:12,padding:14,background:"#fff",textAlign:"left"}}><strong>{service?.name||"Ministry service enquiry"}</strong><p style={{margin:"6px 0",fontSize:".84rem",color:"#526176"}}>Draft · saved on this device · not submitted</p>{draft.message&&<p style={{margin:"6px 0"}}>{draft.message}</p>}<Link className="button buttonLight" href={"/account?service="+encodeURIComponent(serviceId)}>Continue draft</Link></article>})}</div></section>}
          {savedServiceIds.length>0&&<section style={{marginTop:22,textAlign:"left"}} aria-labelledby="offline-services-title"><h2 id="offline-services-title">Saved Ministry services</h2><div style={{display:"grid",gap:8}}>{savedServiceIds.map(id=>{const service=MINISTRY_BUNDLED_SERVICES.find(item=>item.id===id);return <article key={id} style={{border:"1px solid #d6deea",borderRadius:12,padding:12,background:"#fff"}}><strong>{service?.name||"Saved Ministry service"}</strong>{service&&<p style={{margin:"5px 0",color:"#526176"}}>{service.industry}</p>}<Link href={"/account?service="+encodeURIComponent(id)}>Open service guidance →</Link></article>})}</div></section>}
          {!uid && <p>Reconnect and sign in with the Google account used to save your enquiries. Your saved enquiries are kept separate between Citizen Accounts.</p>}
          {uid && notifications.length>0 && <section style={{marginTop:22,textAlign:"left"}} aria-labelledby="offline-notifications-title"><h2 id="offline-notifications-title">Ministry notifications</h2><div style={{display:"grid",gap:10}}>{notifications.map(item=><article key={item.id} style={{border:"1px solid #d6deea",borderRadius:12,padding:14,background:"#fff"}}><strong>{item.title||"Ministry update"}</strong><p style={{margin:"6px 0"}}>{item.body}</p><small style={{color:"#526176"}}>{item.createdAt&&typeof item.createdAt==="object"&&item.createdAt.toDate?item.createdAt.toDate().toLocaleString():typeof item.createdAt==="string"?new Date(item.createdAt).toLocaleString():"Previously received"}</small></article>)}</div></section>}
          {uid && !isOnline && history.length===0 && <p role="status">No submitted enquiry history has been saved on this device yet. Reconnect to refresh your Ministry records.</p>}
          {uid && !isOnline && notifications.length===0 && <p role="status">No previously saved Ministry notifications are available on this device. Reconnect to check for updates.</p>}
          {uid && history.length>0 && <section style={{marginTop:22,textAlign:"left"}} aria-labelledby="offline-history-title"><h2 id="offline-history-title">Enquiry history available on this device</h2><p>These are previously submitted Ministry records. The latest server status may require a connection.</p><div style={{display:"grid",gap:10}}>{history.map(item=><article key={item.id} style={{border:"1px solid #d6deea",borderRadius:12,padding:14,background:"#fff"}}><div style={{display:"flex",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}><strong>{item.serviceName}</strong><span style={{fontSize:".75rem",color:"#526176"}}>{String(item.status||"submitted").replaceAll("_"," ")}</span></div><p style={{margin:"8px 0 4px",fontSize:".84rem",color:"#40516a"}}>Reference: <span data-ministry-translate="false">{item.id}</span></p><p style={{margin:"0 0 8px",fontSize:".78rem",color:"#526176"}}>{new Date(item.createdAt).toLocaleString("en-BW")}</p>{item.staffResponse&&<p style={{margin:0,borderTop:"1px solid #e2e8f0",paddingTop:8}}><strong>Ministry response:</strong> {item.staffResponse}</p>}</article>)}</div></section>}
          {pending.length>0 && <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
            {pending.map(item => <article key={item.id} style={{ border: "1px solid #d6deea", borderRadius: 12, padding: 14, background: "#fff", textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <strong>{item.serviceName.split(" + ").map(name => translateMinistryText(name, language)).join(" + ")}</strong>
                <span style={{ fontSize: ".75rem", color: "#526176" }}>Saved on this device</span>
              </div>
              <p style={{ margin: "8px 0 4px", fontSize: ".84rem", color: "#40516a" }}>Reference: <span data-ministry-translate="false">{item.id}</span></p>
              <p style={{ margin: "0 0 10px", fontSize: ".78rem", color: "#526176" }}>{new Date(item.createdAt).toLocaleString("en-BW")}</p>
              <button type="button" style={secondary} onClick={() => void removeSavedEnquiry(item.id)}>Remove saved enquiry</button>
            </article>)}
            {pending.length === 0 && <p>No enquiries are waiting to be sent from this device.</p>}
          </div>}
          <div className="actions centered" style={{ marginTop: 20 }}>
            <button className="button buttonPrimary" type="button" disabled={busy || !isOnline || !uid || pending.length === 0} onClick={() => void retry()}>{busy ? "Checking…" : "Try sending again"}</button>
            {isOnline && <Link className="button buttonLight" href="/account">Open Citizen Account</Link>}
            <Link className="button buttonLight" href="/">Browse Ministry services</Link>
          </div>
        </section>
      </div>
    </main>
  </MinistryTranslationBoundary>;
}
