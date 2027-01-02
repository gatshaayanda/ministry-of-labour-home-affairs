"use client";
import "../citizen-account.css";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { loadMyMinistryRequests, loadPendingMinistryCitizenRequests, discardPendingMinistryCitizenRequest, queueMinistryCitizenRequest, signInCitizenWithGoogle, syncMinistryCitizenOutbox, type MinistryCloudRequest } from "@/lib/ministry-citizen-cloud";
import { loadMinistryServiceCatalogue, MINISTRY_CATEGORIES, MINISTRY_CATEGORY_DESCRIPTIONS, MINISTRY_BUNDLED_SERVICES, type MinistryCatalogueService, type MinistryCategory } from "@/lib/ministry-service-catalogue";
import { UserRound } from "lucide-react";
import MinistryFeeDisplay from "@/components/MinistryFeeDisplay";
import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";
import MinistryServiceGuide from "@/components/MinistryServiceGuide";
import MinistryCitizenNotifications from "@/components/MinistryCitizenNotifications";
import { loadMinistryCitizenDrafts, saveMinistryCitizenDrafts, type MinistryCitizenEnquiryDraft } from "@/lib/ministry-citizen-local";

const topics: MinistryCategory[] = [...MINISTRY_CATEGORIES];
function isMinistryCategory(value:string):value is MinistryCategory{return (MINISTRY_CATEGORIES as readonly string[]).includes(value);}
const primary: React.CSSProperties = { background:"#2458e8", color:"#fff", border:"1px solid #2458e8", borderRadius:10, padding:"12px 16px", fontWeight:750, cursor:"pointer" };
const secondary: React.CSSProperties = { background:"#fff", color:"#202b3c", border:"1px solid #cbd5e1", borderRadius:10, padding:"10px 13px", fontWeight:650, cursor:"pointer" };
type CitizenEnquiryDraft = MinistryCitizenEnquiryDraft;
type AccountSection = "overview"|"services"|"activity"|"profile";
const CITIZEN_SAVED_SERVICES_KEY = "ministry:citizen-saved-services:v1";
const citizenHistoryKey=(uid:string)=>"ministry:citizen-history:v1:"+encodeURIComponent(uid);
function readCitizenHistory(uid:string):Array<MinistryCloudRequest & {id:string}>{try{const raw=window.localStorage.getItem(citizenHistoryKey(uid));const value=raw?JSON.parse(raw):[];return Array.isArray(value)?value:[]}catch{return []}}
function saveCitizenHistory(uid:string,items:Array<MinistryCloudRequest & {id:string}>){try{window.localStorage.setItem(citizenHistoryKey(uid),JSON.stringify(items))}catch{}}
const citizenSnapshotKey=(uid:string)=>"ministry:citizen-account-snapshot:v1:"+encodeURIComponent(uid);
type CitizenAccountSnapshot={version:1;uid:string;capturedAt:string;name:string;email:string;requests:Array<MinistryCloudRequest & {id:string}>;drafts:Record<string,CitizenEnquiryDraft>;savedServiceIds:string[];services:MinistryCatalogueService[]};
function readCitizenSnapshot(uid:string):CitizenAccountSnapshot|null{
 try{
  const raw=window.localStorage.getItem(citizenSnapshotKey(uid));if(!raw)return null;
  const value=JSON.parse(raw) as Partial<CitizenAccountSnapshot>;
  if(value.version!==1||value.uid!==uid||!Array.isArray(value.requests)||!Array.isArray(value.services)||!value.drafts||typeof value.drafts!=="object")return null;
  return {version:1,uid,capturedAt:typeof value.capturedAt==="string"?value.capturedAt:"",name:typeof value.name==="string"?value.name:"Citizen",email:typeof value.email==="string"?value.email:"",requests:value.requests.filter(item=>item&&item.citizenId===uid&&typeof item.id==="string"),drafts:value.drafts,savedServiceIds:Array.isArray(value.savedServiceIds)?value.savedServiceIds.filter((id):id is string=>typeof id==="string"):[],services:value.services};
 }catch{return null}
}
function saveCitizenSnapshot(snapshot:CitizenAccountSnapshot){
 try{window.localStorage.setItem(citizenSnapshotKey(snapshot.uid),JSON.stringify(snapshot));}catch{}
}
const emptyDraft:CitizenEnquiryDraft = {fullName:"",email:"",phone:"",message:"",preferredLanguage:"en"};
const serviceCardDescription=(description:string)=>description.replace(/\s*This is guidance and enquiry support only; it is not an official government fee or confirmation of an application outcome\.?/gi,"").trim();

export default function CitizenAccountPage() {
 const [language] = useMinistryLanguage();
 const [user,setUser]=useState<{name:string;email:string}|null>(null);
 const [authReady,setAuthReady]=useState(false);
 const [isOnline,setIsOnline]=useState(true);
 const [requests,setRequests]=useState<Array<MinistryCloudRequest & {id:string}>>([]);
 const [pendingRequests,setPendingRequests]=useState<Array<{id:string;serviceName:string;createdAt:string;message:string}>>([]);
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 const [section,setSection]=useState<AccountSection>("overview");
 const [topic,setTopic]=useState<MinistryCategory>(topics[0]);
 const [serviceQuery,setServiceQuery]=useState("");
 const [selectedServiceId,setSelectedServiceId]=useState<string|null>(null);
 const [enquiryDrafts,setEnquiryDrafts]=useState<Record<string,CitizenEnquiryDraft>>({});
 const [draftStorageUid,setDraftStorageUid]=useState<string|null|undefined>(undefined);
 const [savedServiceIds,setSavedServiceIds]=useState<string[]>(()=>{try{const raw=typeof window!=="undefined"?window.localStorage.getItem(CITIZEN_SAVED_SERVICES_KEY):null;const value=raw?JSON.parse(raw):[];return Array.isArray(value)?value.filter((id):id is string=>typeof id==="string"):[];}catch{return [];}});
 const [enquiryStage,setEnquiryStage]=useState<"editing"|"review"|"ready"|"queued"|"submitted">("editing");
 const [submittedReference,setSubmittedReference]=useState("");
 type MinistryService=MinistryCatalogueService;
 const [ministryServices,setMinistryServices]=useState<MinistryService[]>(MINISTRY_BUNDLED_SERVICES);
 useEffect(()=>{let live=true;void loadMinistryServiceCatalogue().then(services=>{if(live)setMinistryServices(services);});return()=>{live=false};},[]);
 const currentDraft=selectedServiceId?enquiryDrafts[selectedServiceId]||emptyDraft:emptyDraft;
 function updateCurrentDraft(field:keyof CitizenEnquiryDraft,value:string){if(!selectedServiceId)return;setEnquiryDrafts(current=>({...current,[selectedServiceId]:{...(current[selectedServiceId]||emptyDraft),[field]:value}}));}
 useEffect(()=>{if(!selectedServiceId)return;setEnquiryDrafts(current=>({...current,[selectedServiceId]:{...(current[selectedServiceId]||emptyDraft),preferredLanguage:language}}));},[language,selectedServiceId]);
 function openServiceDirectory(nextTopic?:string){if(nextTopic&&isMinistryCategory(nextTopic))setTopic(nextTopic);setSelectedServiceId(null);setEnquiryStage("editing");setSection("services");}
 const openDraft=useCallback((serviceId:string)=>{const service=ministryServices.find(item=>item.id===serviceId);if(!service)return;setTopic(service.industry==="Employment Services"||service.industry==="Labour & Workplace"?topics[1]:service.industry==="Immigration & Citizenship"?(service.id==="imm-citizenship"?topics[3]:topics[2]):topics[0]);setSelectedServiceId(serviceId);setEnquiryStage("editing");setSection("services");},[ministryServices]);
 function toggleSavedService(serviceId:string){setSavedServiceIds(current=>current.includes(serviceId)?current.filter(id=>id!==serviceId):[...current,serviceId]);}
 function clearDraft(serviceId:string){
  const service=ministryServices.find(item=>item.id===serviceId);
  const confirmation=language==="tn"?`A o batla go phimola mokwalo wa ${service?.name||"tirelo ya Lefapha"} o o bolokilweng mo sedirisiweng seno? Seno ga se ka ke sa busediwa morago.`:`Clear this saved ${(service?.name||"Ministry")} draft from this device? This cannot be undone.`;
  if(!window.confirm(confirmation))return;
  setEnquiryDrafts(current=>{const next={...current};delete next[serviceId];return next;});
  if(selectedServiceId===serviceId){setSelectedServiceId(null);setEnquiryStage("editing");}
 }
 async function discardPending(id:string){
  const confirmation=language==="tn"?"A o batla go tlosa potso eno mo lenaaneng la tse di emetseng? Ga e ise e romelwe kwa Lefapheng.":"Remove this enquiry from the local waiting list? It has not been submitted to the Ministry.";
  if(!window.confirm(confirmation))return;
  await discardPendingMinistryCitizenRequest(id,auth.currentUser&&!auth.currentUser.isAnonymous?auth.currentUser.uid:undefined);
  setPendingRequests(await loadPendingMinistryCitizenRequests());
  if(submittedReference===id){setSubmittedReference("");setEnquiryStage("editing");}
 }
 useEffect(()=>{if(draftStorageUid!==undefined)saveMinistryCitizenDrafts(draftStorageUid,enquiryDrafts);},[draftStorageUid,enquiryDrafts]);
 useEffect(()=>{
  const uid=draftStorageUid;
  if(!uid||!user||auth.currentUser?.uid!==uid)return;
  saveCitizenSnapshot({version:1,uid,capturedAt:new Date().toISOString(),name:user.name,email:user.email,requests:requests.filter(item=>item.citizenId===uid),drafts:enquiryDrafts,savedServiceIds,services:ministryServices});
 },[draftStorageUid,user,requests,enquiryDrafts,savedServiceIds,ministryServices]);
 useEffect(()=>{try{window.localStorage.setItem(CITIZEN_SAVED_SERVICES_KEY,JSON.stringify(savedServiceIds));}catch{}},[savedServiceIds]);
 const topicServices=ministryServices;
 const visibleServices=topicServices.filter(service=>(service.name+" "+service.description).toLowerCase().includes(serviceQuery.trim().toLowerCase()));
 const selectedService=ministryServices.find(service=>service.id===selectedServiceId);
 const draftIds=useMemo(()=>Object.keys(enquiryDrafts).filter(id=>{const d=enquiryDrafts[id];return !!d&&(!!d.fullName||!!d.email||!!d.phone||!!d.message);}),[enquiryDrafts]);
 const savedServices=ministryServices.filter(service=>savedServiceIds.includes(service.id));
 const latestRequest=requests[0];
 useEffect(()=>{if(enquiryStage==="queued"&&submittedReference&&requests.some(item=>item.id===submittedReference)&&!pendingRequests.some(item=>item.id===submittedReference))setEnquiryStage("submitted");},[enquiryStage,submittedReference,requests,pendingRequests]);
 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const selected=params.get("topic");
  if(selected&&isMinistryCategory(selected)){setTopic(selected);setSection("services");}
  const requestedService=params.get("service");
  if(requestedService)openDraft(requestedService);
  const refreshCitizenData=async()=>{
   const uid=auth.currentUser?.uid;
   if(!uid||auth.currentUser?.isAnonymous)return;
   if(!navigator.onLine){const pending=await loadPendingMinistryCitizenRequests(uid).catch(()=>[]);if(auth.currentUser?.uid===uid)setPendingRequests(pending);return;}
   const [cloudResult,pendingResult]=await Promise.allSettled([loadMyMinistryRequests(uid),loadPendingMinistryCitizenRequests(uid)]);
   if(auth.currentUser?.uid!==uid)return;
   if(cloudResult.status==="fulfilled"){setRequests(cloudResult.value);saveCitizenHistory(uid,cloudResult.value)}
   if(pendingResult.status==="fulfilled")setPendingRequests(pendingResult.value);
   if(cloudResult.status==="rejected"||pendingResult.status==="rejected")setError("Some saved account information could not be opened on this device. Reconnect and try again.");
   else setError("");
  };
  let lastCitizenUid:string|null|undefined;
  const unsubscribe=onAuthStateChanged(auth,async current=>{
   const nextCitizenUid=current&&!current.isAnonymous?current.uid:null;
   if(lastCitizenUid!==undefined&&lastCitizenUid!==nextCitizenUid&&(lastCitizenUid!==null||nextCitizenUid===null)){setSelectedServiceId(null);setEnquiryStage("editing");setSubmittedReference("");}
   lastCitizenUid=nextCitizenUid;
   if(!current||current.isAnonymous){setDraftStorageUid(null);setEnquiryDrafts(loadMinistryCitizenDrafts(null));setUser(null);setRequests([]);void loadPendingMinistryCitizenRequests().then(setPendingRequests).catch(()=>setPendingRequests([]));setAuthReady(true);return;}
   const cachedSnapshot=readCitizenSnapshot(current.uid);
   setDraftStorageUid(current.uid);setEnquiryDrafts(cachedSnapshot?.drafts||loadMinistryCitizenDrafts(current.uid,current.email));
   setRequests(cachedSnapshot?.requests||readCitizenHistory(current.uid));setPendingRequests([]);
   if(cachedSnapshot?.services.length)setMinistryServices(cachedSnapshot.services);
   setSavedServiceIds(()=>{if(cachedSnapshot)return cachedSnapshot.savedServiceIds;try{const raw=window.localStorage.getItem(CITIZEN_SAVED_SERVICES_KEY);const value=raw?JSON.parse(raw):[];return Array.isArray(value)?value.filter((id):id is string=>typeof id==="string"):[];}catch{return [];}});
   setAuthReady(false);
   setUser({name:current.displayName||cachedSnapshot?.name||"Citizen",email:current.email||cachedSnapshot?.email||""});
   if(!navigator.onLine){
    setAuthReady(true);setError("");
    void loadPendingMinistryCitizenRequests(current.uid).then(items=>{if(auth.currentUser?.uid===current.uid)setPendingRequests(items);}).catch(()=>{});
    return;
   }
   try{
    await refreshCitizenData();
    if(navigator.onLine&&(await loadPendingMinistryCitizenRequests()).length){
     void retryCitizenOutbox();
    }
   }catch{setError("Your enquiries could not be loaded. Please try again.");}
   finally{setAuthReady(true);}
  });
  setIsOnline(navigator.onLine);
  const onOnline=()=>{
   setIsOnline(true);
   if(auth.currentUser&&!auth.currentUser.isAnonymous){
    void retryCitizenOutbox();
   }
  };
  const onOffline=()=>setIsOnline(false);
  const onVisible=()=>{setIsOnline(navigator.onLine);if(document.visibilityState==="visible"&&navigator.onLine&&auth.currentUser&&!auth.currentUser.isAnonymous)void retryCitizenOutbox();};
  window.addEventListener("online",onOnline);
  window.addEventListener("offline",onOffline);
  document.addEventListener("visibilitychange",onVisible);
  return()=>{unsubscribe();window.removeEventListener("online",onOnline);window.removeEventListener("offline",onOffline);document.removeEventListener("visibilitychange",onVisible);};
 },[openDraft]);
 async function connect(){if(!navigator.onLine){setError("Google sign-in needs an internet connection. Your drafts and saved enquiries remain on this device; reconnect to access your account.");return;}setBusy(true);setError("");try{await signInCitizenWithGoogle();}catch{setError("Sign-in could not be completed.");}finally{setBusy(false);}}
 async function retryCitizenOutbox(){
  const uid=auth.currentUser?.uid;
  if(!uid||auth.currentUser?.isAnonymous)return;
  setError("");
  try{
   const result=await syncMinistryCitizenOutbox(uid);
   const [cloudResult,pendingResult]=await Promise.allSettled([loadMyMinistryRequests(uid),loadPendingMinistryCitizenRequests(uid)]);
   if(auth.currentUser?.uid!==uid)return;
   if(cloudResult.status==="fulfilled"){setRequests(cloudResult.value);saveCitizenHistory(uid,cloudResult.value)}
   if(pendingResult.status==="fulfilled")setPendingRequests(pendingResult.value);
   if(pendingResult.status==="rejected"){setError("Your saved enquiries could not be opened on this device. Please try again.");return;}
   if(cloudResult.status==="rejected"){setError("Your submitted enquiry history could not be refreshed. Reconnect and try again.");return;}
   if(result.remaining>0){if(result.error&&result.error!=="offline"&&result.error!=="sign-in-required")console.error("Ministry citizen outbox sync failed",result.error);setError(result.error==="offline"?"Your enquiry is saved on this device. Reconnect to send it.":result.error==="sign-in-required"?"Sign in to send your saved enquiry.":"Your enquiry is still saved on this device. Please retry when your connection is ready.");}
   else setError("");
  }catch{if(auth.currentUser?.uid===uid)setError("Your enquiry is still saved on this device. Please try sending it again.");}
 }
 async function submitEnquiry(){
  if(!selectedService||!selectedServiceId)return;
  setBusy(true);setError("");
  try{
   let currentUser=auth.currentUser;
   const id=globalThis.crypto?.randomUUID?.()||`citizen-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
   const createdAt=new Date().toISOString();
   if((!currentUser||currentUser.isAnonymous)&&!navigator.onLine){
    if(!currentDraft.email.trim())throw new Error("Add an email address so this saved enquiry can be matched to your Citizen Account when you reconnect.");
    const offlineRequest={id,serviceId:selectedService.id,serviceName:selectedService.name,fullName:currentDraft.fullName,email:currentDraft.email,phone:currentDraft.phone,message:currentDraft.message,preferredLanguage:currentDraft.preferredLanguage,createdAt};
    await queueMinistryCitizenRequest(offlineRequest);
    setSubmittedReference(id);
    setPendingRequests(current=>[...current.filter(item=>item.id!==id),{id,serviceName:selectedService.name,createdAt,message:currentDraft.message}]);
    setEnquiryDrafts(current=>{const next={...current};delete next[selectedService.id];return next;});
    setEnquiryStage("queued");
    setError("Saved on this device · Not submitted. Sign in with the same email address after reconnecting to send it.");
    return;
   }
   if(!currentUser||currentUser.isAnonymous){
    try{currentUser=await signInCitizenWithGoogle();}
    catch(signInError){
     const code=typeof signInError==="object"&&signInError!==null&&"code"in signInError?String((signInError as {code?:unknown}).code):"";
     if(code.includes("network-request-failed")&&currentDraft.email.trim()){
      const offlineRequest={id,serviceId:selectedService.id,serviceName:selectedService.name,fullName:currentDraft.fullName,email:currentDraft.email,phone:currentDraft.phone,message:currentDraft.message,preferredLanguage:currentDraft.preferredLanguage,createdAt};
      await queueMinistryCitizenRequest(offlineRequest);
      setSubmittedReference(id);setPendingRequests(current=>[...current.filter(item=>item.id!==id),{id,serviceName:selectedService.name,createdAt,message:currentDraft.message}]);
      setEnquiryDrafts(current=>{const next={...current};delete next[selectedService.id];return next;});
      setEnquiryStage("queued");setError("Connection unavailable · Saved on this device, not submitted. Sign in with the same email address after reconnecting.");return;
     }
     throw signInError;
    }
   }
   if(!currentUser.email)throw new Error("Your Google account did not provide an email address. Choose an account with an email address and try again.");
   const cloudRequest={id,serviceId:selectedService.id,serviceName:selectedService.name,fullName:currentUser.displayName?.trim()||currentDraft.fullName,email:currentUser.email,phone:currentDraft.phone,message:currentDraft.message,preferredLanguage:currentDraft.preferredLanguage,createdAt};
   // Persist locally first; Firebase synchronisation must never block the citizen journey.
   await queueMinistryCitizenRequest(cloudRequest,currentUser.uid);
   if(auth.currentUser?.uid!==currentUser.uid)return;
   setSubmittedReference(id);
   setPendingRequests(current=>[...current.filter(item=>item.id!==id),{id,serviceName:selectedService.name,createdAt,message:currentDraft.message}]);
   setEnquiryDrafts(current=>{const next={...current};delete next[selectedService.id];return next;});
   setUser({name:currentUser.displayName||currentDraft.fullName,email:currentUser.email});
   setEnquiryStage("queued");
   void syncMinistryCitizenOutbox(currentUser.uid).then(async result=>{
    if(auth.currentUser?.uid!==currentUser.uid)return;
    const [cloud,pending]=await Promise.all([loadMyMinistryRequests(currentUser.uid),loadPendingMinistryCitizenRequests(currentUser.uid)]);
    if(auth.currentUser?.uid!==currentUser.uid)return;
    setRequests(cloud);saveCitizenHistory(currentUser.uid,cloud);setPendingRequests(pending);
    if(!pending.some(item=>item.id===id))setEnquiryStage("submitted");
    else setError(result.error==="offline"?"Your enquiry is saved on this device. Reconnect to send it.":result.error==="sign-in-required"?"Sign in to send your saved enquiry.":"Your enquiry is still saved on this device. Please retry when your connection is ready.");
   }).catch(()=>{if(auth.currentUser?.uid===currentUser.uid)setError("Your enquiry is saved on this device. Reconnect to send it.");});
  }catch(e){setError(e instanceof Error?e.message:"Your enquiry could not be saved. Your draft has been kept so you can try again.");}
  finally{setBusy(false);}
 }
 const navItems:Array<{id:AccountSection;label:string}>=[{id:"overview",label:"Overview"},{id:"services",label:"My services"},{id:"activity",label:"Activity"},{id:"profile",label:"Profile"}];

 return <MinistryTranslationBoundary language={language}><main className="citizen-account-shell"><div className="ca-frame">
  <header className="ca-masthead"><Link href="/" className="ca-brand" aria-label="Ministry of Labour and Home Affairs home"><small>REPUBLIC OF BOTSWANA</small><strong>Ministry of Labour and Home Affairs</strong></Link><MinistryLanguageToggle/><div className="ca-masthead-account"><span>CITIZEN ACCOUNT</span><i aria-hidden="true"><UserRound size={19}/></i></div></header>
  <header className="ca-hero"><div className="ca-hero-copy"><div className="ca-eyebrow">{section==="services"?"MINISTRY SERVICES / "+topic.toUpperCase():section==="overview"?"CITIZEN ACCOUNT / BOTSWANA":section==="activity"?"CITIZEN ACCOUNT / ACTIVITY":"CITIZEN ACCOUNT / PROFILE"}</div><h1>{section==="overview"?(user?"Dumela, "+user.name.split(" ")[0]+".":"Your Ministry account."):section==="services"?(selectedService?selectedService.name+".":topic+"."):section==="activity"?"Your activity.":"Your profile."}</h1><p>{section==="overview"?"A personal place to continue your Ministry enquiries, keep useful services close and find your next step.":section==="services"?(selectedService?"Read the service guidance and prepare an enquiry when you are ready.":MINISTRY_CATEGORY_DESCRIPTIONS[topic]):section==="activity"?"See the enquiries connected to your account and drafts saved on this device.":"Your signed-in account details and the information used to contact you."}</p></div></header>
  <nav className="ca-nav" aria-label="Citizen account sections">{navItems.map(item=><button key={item.id} type="button" className={section===item.id?"is-active":""} aria-current={section===item.id?"page":undefined} onClick={()=>{setSection(item.id);setSelectedServiceId(null);}}>{item.label}</button>)}</nav>
  {!isOnline&&<p className="ca-muted" role="status">Offline · showing Ministry services and account records previously saved on this device. New enquiries will remain saved here until you reconnect.</p>}
  {error&&<p className="ca-alert" role="alert">{error}</p>}

  {section==="overview"&&<>
   <section className="ca-welcome-row ca-account-intro"><div><span className="ca-eyebrow">ACCOUNT OVERVIEW</span><h2>{user?"Your account, at a glance.":"Sign in to manage your Ministry enquiries."}</h2><p>{user?"Your saved work and enquiries connected to this account are shown here.":"Your private enquiries are linked to your Google account. You can still use My services without signing in."}</p></div></section>
   {!user&&<section className="ca-panel ca-signin-panel"><div className="ca-panel-heading"><div><span className="ca-eyebrow">PRIVATE ACCOUNT ACCESS</span><h2>Access your enquiries.</h2><p>Sign in with Google to retrieve enquiries connected to your Citizen Account.</p></div></div><button type="button" style={primary} onClick={connect} disabled={busy}>{busy?"Connecting…":"Sign in with Google"}</button></section>}
   <div className="ca-stat-grid" role="group" aria-label="Account summary">
    <button type="button" className="ca-stat" onClick={()=>setSection("activity")}><span>SUBMITTED ENQUIRIES</span><strong>{user?requests.length:"—"}</strong><small>{user?"Records linked to your account":"Sign in to view"}</small></button>
    <button type="button" className="ca-stat" onClick={()=>setSection("activity")}><span>ENQUIRY DRAFTS</span><strong>{draftIds.length}</strong><small>Saved on this device · not submitted</small></button>
    <button type="button" className="ca-stat" onClick={()=>setSection("services")}><span>SAVED SERVICES</span><strong>{savedServices.length}</strong><small>Shortcuts saved in this browser</small></button>
   </div>
   <section className="ca-panel ca-continue"><div className="ca-panel-heading"><div><span className="ca-eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue your journey</h2></div><span className="ca-panel-icon">↗</span></div>
    {draftIds.length&&ministryServices.find(service=>service.id===draftIds[draftIds.length-1])?<div className="ca-resume-card"><div><span className="ca-status ca-status-draft">DRAFT · THIS DEVICE · NOT SUBMITTED</span><h3>{ministryServices.find(service=>service.id===draftIds[draftIds.length-1])?.name}</h3><p>Your enquiry details are saved on this device. Continue editing or review them.</p></div><button type="button" style={primary} onClick={()=>openDraft(draftIds[draftIds.length-1])}>Continue draft →</button></div>
     :<div className="ca-empty"><strong>{user?"No draft in progress.":"Your account-linked drafts will be available after sign-in."}</strong><p>{user?"Submitted enquiries and recent account activity appear below when records are available.":"Sign in to access private account activity. The public service directory remains available under My services."}</p>{user&&<button type="button" style={secondary} onClick={()=>setSection("activity")}>View activity →</button>}</div>}
   </section>
   {savedServices.length>0?<section className="ca-panel ca-saved-overview"><div className="ca-panel-heading"><div><span className="ca-eyebrow">YOUR SHORTLIST</span><h2>Saved services</h2><p>Services you kept for quick access.</p></div><button type="button" className="ca-text-link" onClick={()=>setSection("services")}>Manage →</button></div><div className="ca-saved-overview-list">{savedServices.map(service=><button type="button" key={service.id} onClick={()=>{setSection("services");setSelectedServiceId(service.id);setEnquiryStage("editing");}}><span><strong>{service.name}</strong><small>{service.industry}</small></span><b>View service →</b></button>)}</div></section>
    :<section className="ca-panel ca-saved-overview ca-saved-empty"><div className="ca-panel-heading"><div><span className="ca-eyebrow">YOUR SHORTLIST</span><h2>No saved services yet.</h2><p>When you save a service in My services, it will be kept here for quick access.</p></div><button type="button" className="ca-text-link" onClick={()=>setSection("services")}>My services →</button></div></section>}
   {user&&latestRequest&&<section className="ca-panel ca-recent-activity"><div className="ca-panel-heading"><div><span className="ca-eyebrow">ACCOUNT ACTIVITY</span><h2>Recent enquiry</h2><p>Latest record retrieved from your signed-in account.</p></div><button type="button" className="ca-text-link" onClick={()=>setSection("activity")}>All activity →</button></div><div className="ca-resume-card"><div><span className="ca-status">SUBMITTED ENQUIRY</span><h3>{latestRequest.serviceName}</h3><p>Reference {latestRequest.id} · {latestRequest.status}</p></div></div></section>}
   {!user&&<p className="ca-signin-note">Sign in with Google to retrieve your enquiries and continue your Citizen Account.</p>}
  </>}
  {section==="services"&&<section className="ca-panel ca-directory">
   <div className="ca-panel-heading"><div><span className="ca-eyebrow">MINISTRY SERVICE DIRECTORY</span><p>Browse the published Ministry service guide, search across services and save useful services for quick access.</p></div></div>
   {savedServices.length>0&&<div className="ca-saved-strip"><strong>Saved by you</strong><div>{savedServices.map(service=><button type="button" key={service.id} onClick={()=>openDraft(service.id)}>{service.name} →</button>)}</div></div>}
   
   <label className="ca-search">Search Ministry services<input type="search" value={serviceQuery} onChange={event=>setServiceQuery(event.target.value)} placeholder="Try Omang, passport, birth, wages…" /></label>
   {selectedService?<article className="ca-service-detail"><button type="button" className="ca-back-button" onClick={()=>{setSelectedServiceId(null);setEnquiryStage("editing");}}>← Back to {topic}</button>
    <div className="ca-service-detail-head"><div><span className="ca-eyebrow">{topic.toUpperCase()} / SERVICE GUIDANCE</span><h2>{selectedService.name}</h2></div><button type="button" style={secondary} onClick={()=>toggleSavedService(selectedService.id)}>{savedServiceIds.includes(selectedService.id)?"★ Saved":"☆ Save service"}</button></div>
    <p className="ca-service-description">{serviceCardDescription(selectedService.description)}</p><MinistryFeeDisplay feeSchedule={selectedService.feeSchedule} variant="detail" />
    <section className="ca-enquiry" aria-label="Current enquiry"><div className="ca-enquiry-heading"><span className="ca-eyebrow">MINISTRY ENQUIRY</span><h3>{enquiryStage==="submitted"?"Enquiry submitted":enquiryStage==="queued"?"Enquiry saved on this device":"Tell us what you need help with"}</h3><p>{enquiryStage==="submitted"?"Your enquiry has been saved to your signed-in account.":enquiryStage==="queued"?"Your enquiry is waiting for cloud synchronisation.":"Your draft is saved on this device until you submit it."}</p></div>
     {enquiryStage==="submitted"?<div className="ca-submitted" role="status"><span className="ca-status">SUBMITTED</span><h3>Thank you. Your enquiry has been received.</h3><p>Your enquiry is now linked to your Google-signed-in Citizen Account. Keep this reference for your records:</p><strong className="ca-reference">{submittedReference}</strong><p>Your enquiry has been saved and linked to your Citizen Account. Keep the reference for follow-up.</p><div className="ca-form-actions"><button type="button" style={primary} onClick={()=>{setSection("activity");setSelectedServiceId(null);}}>View my activity →</button><button type="button" style={secondary} onClick={()=>openServiceDirectory()}>Browse another service</button></div></div>:enquiryStage==="queued"?<div className="ca-queued" role="status"><span className="ca-status ca-status-draft">SAVED ON THIS DEVICE · NOT YET SUBMITTED</span><h3>Your enquiry is safely saved here.</h3><p>Your enquiry is saved on this device and is waiting for your connection to return. You can keep this reference for your records:</p><strong className="ca-reference">{submittedReference}</strong><div className="ca-form-actions"><button type="button" style={secondary} onClick={()=>{setSection("activity");setSelectedServiceId(null);}}>View activity →</button><button type="button" style={secondary} onClick={()=>void retryCitizenOutbox()}>Retry synchronisation</button></div></div>:enquiryStage!=="editing"?<div className="ca-review"><div className="ca-review-row"><span>Full name</span><strong>{currentDraft.fullName}</strong></div><div className="ca-review-row"><span>Email</span><strong>{currentDraft.email}</strong></div><div className="ca-review-row"><span>Phone</span><strong>{currentDraft.phone||"Not provided"}</strong></div><div className="ca-review-row"><span>Preferred language</span><strong>{currentDraft.preferredLanguage==="tn"?"Setswana":"English"}</strong></div><div className="ca-review-message"><span>Enquiry details</span><p data-ministry-translate="false">{currentDraft.message}</p></div>
      <div className="ca-form-actions"><button type="button" style={secondary} onClick={()=>setEnquiryStage("editing")}>Edit details</button>{enquiryStage==="review"?<button type="button" style={primary} disabled={!currentDraft.fullName.trim()||!currentDraft.email.trim()||!currentDraft.message.trim()} onClick={()=>setEnquiryStage("ready")}>Continue to secure submission →</button>:<><button type="button" style={secondary} onClick={()=>setEnquiryStage("review")}>Back to review</button><button type="button" style={primary} disabled={busy} onClick={submitEnquiry}>{busy?"Submitting…":auth.currentUser&&!auth.currentUser.isAnonymous?"Submit enquiry securely":"Sign in with Google & submit"}</button></>}</div>
      <p className="ca-form-note">{enquiryStage==="ready"?"The next step securely signs you in with Google if needed, then submits this enquiry to your Citizen Account.":"Review your details before continuing. Nothing is submitted until you confirm below."}</p></div>
     :<form onSubmit={event=>{event.preventDefault();setEnquiryStage("review");}} className="ca-form">
      <label>Full name<input required maxLength={100} value={currentDraft.fullName} onChange={event=>updateCurrentDraft("fullName",event.target.value)} autoComplete="name" /></label>
      <label>Email address<input type="email" required maxLength={254} value={currentDraft.email} onChange={event=>updateCurrentDraft("email",event.target.value)} autoComplete="email" /></label>
      <label>Phone number <span>(optional)</span><input type="tel" maxLength={40} value={currentDraft.phone} onChange={event=>updateCurrentDraft("phone",event.target.value)} autoComplete="tel" /></label>
      <label>Preferred language<select value={currentDraft.preferredLanguage} onChange={event=>updateCurrentDraft("preferredLanguage",event.target.value as "en"|"tn")}><option value="en">English</option><option value="tn">Setswana</option></select></label>
      <label className="ca-message-field">What do you need help with?<textarea required maxLength={4000} rows={5} value={currentDraft.message} onChange={event=>updateCurrentDraft("message",event.target.value)} placeholder="Describe your enquiry. Please avoid sharing unnecessary sensitive information." /></label>
      <div className="ca-form-actions"><span>Draft saves automatically on this device.</span><button type="submit" style={primary}>Review enquiry →</button></div>
     </form>}
    </section></article>
   :visibleServices.length?<div className="ca-service-list">{visibleServices.map(service=><article key={service.id}><div><span className="ca-eyebrow">{service.industry}</span><h3>{service.name}</h3><p>{serviceCardDescription(service.description)}</p></div><div className="ca-service-actions"><button type="button" className="ca-save-button" onClick={()=>toggleSavedService(service.id)} aria-pressed={savedServiceIds.includes(service.id)}>{savedServiceIds.includes(service.id)?"★ Saved":"☆ Save"}</button><button type="button" style={primary} onClick={()=>{setSelectedServiceId(service.id);setEnquiryStage("editing");}}>View service →</button></div></article>)}</div>
   :<div className="ca-empty"><strong>No matching services found.</strong><p>Try another search or choose a different topic.</p><button type="button" style={secondary} onClick={()=>setServiceQuery("")}>Clear search</button></div>}
  </section>}

  {section==="activity"&&<section className="ca-panel ca-activity"><div className="ca-panel-heading"><div><span className="ca-eyebrow">YOUR MINISTRY RECORD</span><h2>Enquiries and drafts</h2><p>Submitted enquiries are retrieved from your signed-in account. Drafts remain on this device until you submit them.</p></div></div>
   {!user?<div className="ca-empty"><strong>Sign in to view your Ministry enquiries.</strong><p>Use the Google account you used when submitting an enquiry. Drafts saved on this device remain available below.</p><button type="button" style={primary} onClick={connect} disabled={busy}>{busy?"Connecting…":"Sign in with Google"}</button></div>
   :requests.length?<div className="ca-request-list">{requests.map(request=><article key={request.id}><div className="ca-request-top"><div><span className="ca-eyebrow">SUBMITTED ENQUIRY</span><h3>{request.serviceName}</h3></div><span className="ca-status">{request.status}</span></div><p data-ministry-translate="false">{request.message}</p><small>Reference: {request.id} · {new Date(request.createdAt).toLocaleDateString()}</small></article>)}</div>
   :<div className="ca-empty"><strong>{!isOnline?"No submitted enquiry history is available offline on this device.":"No submitted enquiries are linked to this account yet."}</strong><p>{!isOnline?"Reconnect to refresh your submitted Ministry records. Any locally saved enquiries remain listed separately below.":"When an enquiry is submitted while signed in, it will appear here. Locally saved requests are shown separately below until cloud synchronisation succeeds."}</p><button type="button" style={primary} onClick={()=>openServiceDirectory()}>Browse services →</button></div>}
   {pendingRequests.length>0&&<div className="ca-pending-block"><div className="ca-panel-heading"><div><span className="ca-eyebrow">SAVED LOCALLY · NOT SUBMITTED</span><h3>Waiting to synchronise</h3><p>These enquiries are saved on this device and are waiting for synchronisation. Reconnect to continue.</p></div></div>{pendingRequests.map(item=><article className="ca-pending-row" key={item.id}><div><strong>{item.serviceName}</strong><p data-ministry-translate="false">{item.message.slice(0,130)}{item.message.length>130?"…":""}</p><small>Local reference: {item.id} · Not yet submitted</small></div><div className="ca-row-actions"><button type="button" style={secondary} disabled={!auth.currentUser||auth.currentUser.isAnonymous||!navigator.onLine} onClick={()=>void retryCitizenOutbox()}>Retry</button><button type="button" className="ca-danger-button" onClick={()=>discardPending(item.id)}>Clear local copy</button></div></article>)}</div>}
   <div className="ca-drafts-block"><div className="ca-panel-heading"><div><span className="ca-eyebrow">SAVED ON THIS DEVICE</span><h3>Your enquiry drafts</h3></div><span className="ca-count">{draftIds.length}</span></div>
    {draftIds.length?draftIds.map(id=>{const service=ministryServices.find(item=>item.id===id);const draft=enquiryDrafts[id];return <article className="ca-draft-row" key={id}><div><strong>{service?.name||"Ministry enquiry"}</strong><p data-ministry-translate={draft.message?"false":undefined}>{draft.message?draft.message.slice(0,130)+(draft.message.length>130?"…":""):"Details started · not submitted"}</p><small>Not submitted · saved in this browser</small></div><div className="ca-row-actions"><button type="button" style={secondary} onClick={()=>openDraft(id)}>Continue →</button><button type="button" className="ca-danger-button" onClick={()=>clearDraft(id)}>Clear draft</button></div></article>;})
    :<p className="ca-muted">No enquiry drafts saved on this device.</p>}
   </div>
  </section>}

  {section==="profile"&&<section className="ca-panel ca-profile"><span className="ca-eyebrow">ACCOUNT PROFILE</span><h2>Your account details</h2>
   {!authReady?<p className="ca-muted">Checking your sign-in…</p>:user?<><div className="ca-profile-card"><span className="ca-avatar">{user.name.slice(0,1).toUpperCase()}</span><div><strong>{user.name}</strong><span>{user.email}</span><small>Signed in with Google</small></div></div><div className="ca-profile-note"><strong>About this account</strong><p>Your Google account is used to sign in and retrieve enquiries linked to this account.</p></div><button type="button" style={secondary} onClick={()=>signOut(auth)}>Sign out</button></>:<div className="ca-empty"><strong>Sign in to access your account.</strong><p>Your profile details are shown here after Google sign-in. You can still browse public Ministry services without an account.</p><button type="button" style={primary} onClick={connect} disabled={busy}>{busy?"Connecting…":"Sign in with Google"}</button></div>}
  </section>}

   {section==="profile"&&<MinistryCitizenNotifications/>}
   <MinistryServiceGuide services={ministryServices} onOpenCitizenAccount={(serviceId,nextTopic)=>{if(serviceId){openDraft(serviceId);}else{openServiceDirectory(nextTopic);}}}/>
  <footer className="ca-footer"><span>MINISTRY OF LABOUR AND HOME AFFAIRS · BOTSWANA</span><p>Your Citizen Account for Ministry services.</p><Link href="/">Return to Ministry OS →</Link></footer>
 </div></main></MinistryTranslationBoundary>;
}
