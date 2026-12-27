"use client";
import "../citizen-account.css";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { loadMyMinistryRequests, loadPendingMinistryCitizenRequests, discardPendingMinistryCitizenRequest, queueMinistryCitizenRequest, signInCitizenWithGoogle, syncMinistryCitizenOutbox, type MinistryCloudRequest } from "@/lib/ministry-citizen-cloud";
import MINISTRY_PRESET from "@/lib/ministry-preset";

const topics = ["Identity & life events", "Work & employment", "Immigration & permits", "Citizenship"];
const primary: React.CSSProperties = { background:"#2458e8", color:"#fff", border:"1px solid #2458e8", borderRadius:10, padding:"12px 16px", fontWeight:750, cursor:"pointer" };
const secondary: React.CSSProperties = { background:"#fff", color:"#202b3c", border:"1px solid #cbd5e1", borderRadius:10, padding:"10px 13px", fontWeight:650, cursor:"pointer" };
type CitizenEnquiryDraft = { fullName:string; email:string; phone:string; message:string; preferredLanguage:"en"|"tn" };
type AccountSection = "overview"|"services"|"activity"|"profile";
const CITIZEN_DRAFTS_KEY = "ministry:citizen-enquiry-drafts:v1";
const CITIZEN_SAVED_SERVICES_KEY = "ministry:citizen-saved-services:v1";
const emptyDraft:CitizenEnquiryDraft = {fullName:"",email:"",phone:"",message:"",preferredLanguage:"en"};
const serviceCardDescription=(description:string)=>description.replace(/\s*This is guidance and enquiry support only; it is not an official government fee or confirmation of an application outcome\.?/gi,"").trim();

export default function CitizenAccountPage() {
 const [user,setUser]=useState<{name:string;email:string}|null>(null);
 const [authReady,setAuthReady]=useState(false);
 const [requests,setRequests]=useState<Array<MinistryCloudRequest & {id:string}>>([]);
 const [pendingRequests,setPendingRequests]=useState<Array<{id:string;serviceName:string;createdAt:string;message:string}>>([]);
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 const [section,setSection]=useState<AccountSection>("overview");
 const [topic,setTopic]=useState(topics[0]);
 const [serviceQuery,setServiceQuery]=useState("");
 const [selectedServiceId,setSelectedServiceId]=useState<string|null>(null);
 const [enquiryDrafts,setEnquiryDrafts]=useState<Record<string,CitizenEnquiryDraft>>(()=>{try{const raw=typeof window!=="undefined"?window.localStorage.getItem(CITIZEN_DRAFTS_KEY):null;return raw?JSON.parse(raw) as Record<string,CitizenEnquiryDraft>:{};}catch{return {};}});
 const [savedServiceIds,setSavedServiceIds]=useState<string[]>(()=>{try{const raw=typeof window!=="undefined"?window.localStorage.getItem(CITIZEN_SAVED_SERVICES_KEY):null;const value=raw?JSON.parse(raw):[];return Array.isArray(value)?value.filter((id):id is string=>typeof id==="string"):[];}catch{return [];}});
 const [enquiryStage,setEnquiryStage]=useState<"editing"|"review"|"ready"|"queued"|"submitted">("editing");
 const [submittedReference,setSubmittedReference]=useState("");
 type MinistryService=(typeof MINISTRY_PRESET.data.services)[number];
 const [ministryServices,setMinistryServices]=useState<MinistryService[]>(MINISTRY_PRESET.data.services.filter(service=>service.active));
 useEffect(()=>{let live=true;void getDocs(collection(db,"ministryServices")).then(snapshot=>{if(!live)return;const merged=new Map<string,MinistryService>();MINISTRY_PRESET.data.services.forEach(service=>merged.set(service.id,service));snapshot.docs.forEach(item=>{const data=item.data();if(data.status!=="published"||data.active===false){merged.delete(item.id);return;}const base=merged.get(item.id);merged.set(item.id,{...(base||{id:item.id,name:typeof data.name==="string"?data.name:"Ministry service",industry:typeof data.industry==="string"?data.industry:"Public service",description:typeof data.description==="string"?data.description:"Service information provided by the Ministry.",price:0,media:"",mediaType:"image" as const,active:true}),...data,id:item.id,price:typeof data.price==="number"?data.price:base?.price??0,media:typeof data.media==="string"?data.media:base?.media??"",mediaType:data.mediaType==="video"?"video" as const:"image" as const,active:true});});setMinistryServices([...merged.values()].filter(service=>service.active));}).catch(()=>{/* Keep the bundled catalogue available when offline or Firestore is unavailable. */});return()=>{live=false}},[]);
 const currentDraft=selectedServiceId?enquiryDrafts[selectedServiceId]||emptyDraft:emptyDraft;
 function updateCurrentDraft(field:keyof CitizenEnquiryDraft,value:string){if(!selectedServiceId)return;setEnquiryDrafts(current=>({...current,[selectedServiceId]:{...(current[selectedServiceId]||emptyDraft),[field]:value}}));}
 function openServiceDirectory(nextTopic?:string){if(nextTopic&&topics.includes(nextTopic))setTopic(nextTopic);setSelectedServiceId(null);setEnquiryStage("editing");setSection("services");}
 function openDraft(serviceId:string){const service=ministryServices.find(item=>item.id===serviceId);if(!service)return;setTopic(service.industry==="Employment Services"||service.industry==="Labour & Workplace"?topics[1]:service.industry==="Immigration & Citizenship"?(service.id==="imm-citizenship"?topics[3]:topics[2]):topics[0]);setSelectedServiceId(serviceId);setEnquiryStage("editing");setSection("services");}
 function toggleSavedService(serviceId:string){setSavedServiceIds(current=>current.includes(serviceId)?current.filter(id=>id!==serviceId):[...current,serviceId]);}
 function clearDraft(serviceId:string){
  const service=ministryServices.find(item=>item.id===serviceId);
  if(!window.confirm("Clear this saved "+(service?.name||"Ministry")+" draft from this device? This cannot be undone."))return;
  setEnquiryDrafts(current=>{const next={...current};delete next[serviceId];return next;});
  if(selectedServiceId===serviceId){setSelectedServiceId(null);setEnquiryStage("editing");}
 }
 function discardPending(id:string){
  if(!window.confirm("Remove this enquiry from the local waiting list? It has not been submitted to the Ministry."))return;
  discardPendingMinistryCitizenRequest(id);
  setPendingRequests(loadPendingMinistryCitizenRequests());
  if(submittedReference===id){setSubmittedReference("");setEnquiryStage("editing");}
 }
 useEffect(()=>{try{window.localStorage.setItem(CITIZEN_DRAFTS_KEY,JSON.stringify(enquiryDrafts));}catch{}},[enquiryDrafts]);
 useEffect(()=>{try{window.localStorage.setItem(CITIZEN_SAVED_SERVICES_KEY,JSON.stringify(savedServiceIds));}catch{}},[savedServiceIds]);
 const topicIndustries:Record<string,string[]>={"Identity & life events":["Identity & Civil Registration"],"Work & employment":["Employment Services","Labour & Workplace"],"Immigration & permits":["Immigration & Citizenship"],"Citizenship":["Immigration & Citizenship"]};
 const topicServices=ministryServices.filter(service=>topic==="Citizenship"?service.id==="imm-citizenship":topic==="Immigration & permits"?service.industry==="Immigration & Citizenship"&&service.id!=="imm-citizenship":(topicIndustries[topic]||[]).includes(service.industry));
 const visibleServices=topicServices.filter(service=>(service.name+" "+service.description).toLowerCase().includes(serviceQuery.trim().toLowerCase()));
 const selectedService=ministryServices.find(service=>service.id===selectedServiceId);
 const draftIds=useMemo(()=>Object.keys(enquiryDrafts).filter(id=>{const d=enquiryDrafts[id];return !!d&&(!!d.fullName||!!d.email||!!d.phone||!!d.message);}),[enquiryDrafts]);
 const savedServices=ministryServices.filter(service=>savedServiceIds.includes(service.id));
 const latestRequest=requests[0];
 useEffect(()=>{if(enquiryStage==="queued"&&submittedReference&&requests.some(item=>item.id===submittedReference)&&!pendingRequests.some(item=>item.id===submittedReference))setEnquiryStage("submitted");},[enquiryStage,submittedReference,requests,pendingRequests]);
 useEffect(()=>{
  const selected=new URLSearchParams(window.location.search).get("topic");
  if(selected&&topics.includes(selected)){setTopic(selected);setSection("services");}
  const refreshCitizenData=async()=>{
   try{
    const [cloud,pending]=await Promise.all([loadMyMinistryRequests(),Promise.resolve(loadPendingMinistryCitizenRequests())]);
    setRequests(cloud);setPendingRequests(pending);
   }catch{setError("Your enquiries could not be refreshed. Please try again.");}
  };
  const unsubscribe=onAuthStateChanged(auth,async current=>{
   if(!current||current.isAnonymous){setUser(null);setRequests([]);setPendingRequests([]);setAuthReady(true);return;}
   setUser({name:current.displayName||"Citizen",email:current.email||""});
   try{
    await refreshCitizenData();
    if(navigator.onLine&&loadPendingMinistryCitizenRequests().length){
     void retryCitizenOutbox();
    }
    setError("");
   }catch{setError("Your enquiries could not be loaded. Please try again.");}
   finally{setAuthReady(true);}
  });
  const onOnline=()=>{
   if(auth.currentUser&&!auth.currentUser.isAnonymous){
    void syncMinistryCitizenOutbox().then(refreshCitizenData).catch(()=>setError("A saved enquiry is still waiting to synchronise."));
   }
  };
  window.addEventListener("online",onOnline);
  return()=>{unsubscribe();window.removeEventListener("online",onOnline);};
 },[]);
 async function connect(){setBusy(true);setError("");try{await signInCitizenWithGoogle();}catch(e){setError(e instanceof Error?e.message:"Sign-in could not be completed.");}finally{setBusy(false);}}
 async function retryCitizenOutbox(){
  setError("");
  try{
   const result=await syncMinistryCitizenOutbox();
   const [cloud,pending]=await Promise.all([loadMyMinistryRequests(),Promise.resolve(loadPendingMinistryCitizenRequests())]);
   setRequests(cloud);setPendingRequests(pending);
   if(result.remaining>0)setError(result.error?`Synchronisation diagnostic: ${result.error}`:"Your enquiry is still queued locally. Synchronisation has not completed.");
  }catch(e){setError(e instanceof Error?e.message:"Synchronisation failed with an unknown error.");}
 }
 async function submitEnquiry(){
  if(!selectedService||!selectedServiceId)return;
  setBusy(true);setError("");
  try{
   let currentUser=auth.currentUser;
   if(!currentUser||currentUser.isAnonymous)currentUser=await signInCitizenWithGoogle();
   if(!currentUser.email)throw new Error("Your Google account did not provide an email address. Choose an account with an email address and try again.");
   const id=globalThis.crypto?.randomUUID?.()||`citizen-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
   const createdAt=new Date().toISOString();
   const cloudRequest={id,serviceId:selectedService.id,serviceName:selectedService.name,fullName:currentUser.displayName?.trim()||currentDraft.fullName,email:currentUser.email,phone:currentDraft.phone,message:currentDraft.message,preferredLanguage:currentDraft.preferredLanguage,createdAt};
   // Persist locally first; Firebase synchronisation must never block the citizen journey.
   queueMinistryCitizenRequest(cloudRequest);
   setSubmittedReference(id);
   setPendingRequests(loadPendingMinistryCitizenRequests());
   setEnquiryDrafts(current=>{const next={...current};delete next[selectedService.id];return next;});
   setUser({name:currentUser.displayName||currentDraft.fullName,email:currentUser.email});
   setEnquiryStage("queued");
   void syncMinistryCitizenOutbox().then(async result=>{
    const [cloud,pending]=await Promise.all([loadMyMinistryRequests(),Promise.resolve(loadPendingMinistryCitizenRequests())]);
    setRequests(cloud);setPendingRequests(pending);
    if(!pending.some(item=>item.id===id))setEnquiryStage("submitted");
    else setError(result.error?`Synchronisation diagnostic: ${result.error}`:"Your enquiry is saved on this device, but has not yet reached the Ministry system. It will retry when you're back online.");
   }).catch(e=>setError(e instanceof Error?e.message:"Your enquiry is saved on this device, but cloud synchronisation is still pending."));
  }catch(e){setError(e instanceof Error?e.message:"Your enquiry could not be saved. Your draft has been kept so you can try again.");}
  finally{setBusy(false);}
 }
 const navItems:Array<{id:AccountSection;label:string}>=[{id:"overview",label:"Overview"},{id:"services",label:"My services"},{id:"activity",label:"Activity"},{id:"profile",label:"Profile"}];

 return <main className="citizen-account-shell"><div className="ca-frame">
  <div className="ca-topline"><Link href="/" className="ca-back">← Ministry of Labour and Home Affairs</Link><span className="ca-topline-label">CITIZEN ACCOUNT</span></div>
  <header className="ca-hero"><div className="ca-hero-copy"><div className="ca-eyebrow">MINISTRY OF LABOUR AND HOME AFFAIRS · BOTSWANA</div><h1>{section==="overview"?(user?"Dumela, "+user.name.split(" ")[0]+".":"Your Ministry account."):section==="services"?"Your services.":section==="activity"?"Your activity.":"Your profile."}</h1><p>{section==="overview"?"A personal place to continue your Ministry enquiries, keep useful services close and find your next step.":section==="services"?"Browse Ministry services, save the ones you use and start an enquiry when you need help.":section==="activity"?"See the enquiries connected to your account and drafts saved on this device.":"Your signed-in account details and the information used to contact you."}</p></div><div className="ca-hero-mark" aria-hidden="true"><span>BW</span><i/><i/><i/></div></header>
  <nav className="ca-nav" aria-label="Citizen account sections">{navItems.map(item=><button key={item.id} type="button" className={section===item.id?"is-active":""} aria-current={section===item.id?"page":undefined} onClick={()=>{setSection(item.id);setSelectedServiceId(null);}}>{item.label}</button>)}</nav>
  {error&&<p className="ca-alert" role="alert">{error}</p>}

  {section==="overview"&&<>
   <section className="ca-welcome-row ca-account-intro"><div><span className="ca-eyebrow">ACCOUNT OVERVIEW</span><h2>{user?"Your account, at a glance.":"Sign in to manage your Ministry enquiries."}</h2><p>{user?"Your saved work and enquiries connected to this account are shown here.":"Your private enquiries are linked to your Google account. You can still use My services without signing in."}</p></div></section>
   {!user&&<section className="ca-panel ca-signin-panel"><div className="ca-panel-heading"><div><span className="ca-eyebrow">PRIVATE ACCOUNT ACCESS</span><h2>Access your enquiries.</h2><p>Sign in with Google to retrieve enquiries connected to your account. Google sign-in does not prove legal identity or eligibility.</p></div></div><button type="button" style={primary} onClick={connect} disabled={busy}>{busy?"Connecting…":"Sign in with Google"}</button></section>}
   <div className="ca-stat-grid" aria-label="Account summary">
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
   {!user&&<p className="ca-signin-note">Signing in with Google provides account access only; it is not legal identity verification.</p>}
  </>}
  {section==="services"&&<section className="ca-panel ca-directory">
   <div className="ca-panel-heading"><div><span className="ca-eyebrow">MINISTRY SERVICE DIRECTORY</span><h2>{savedServices.length?"Your services and more.":"Find a Ministry service."}</h2><p>Browse the active Ministry service guide. Save useful services to return to them quickly.</p></div></div>
   {savedServices.length>0&&<div className="ca-saved-strip"><strong>Saved by you</strong><div>{savedServices.map(service=><button type="button" key={service.id} onClick={()=>openDraft(service.id)}>{service.name} →</button>)}</div></div>}
   <div className="ca-topic-tabs" aria-label="Service categories">{topics.map(item=><button key={item} type="button" onClick={()=>{setTopic(item);setSelectedServiceId(null);setEnquiryStage("editing");setServiceQuery("");}} aria-pressed={topic===item}>{item}</button>)}</div>
   <label className="ca-search">Search Ministry services<input type="search" value={serviceQuery} onChange={event=>setServiceQuery(event.target.value)} placeholder="Try Omang, passport, birth, wages…" /></label>
   {selectedService?<article className="ca-service-detail"><button type="button" className="ca-back-button" onClick={()=>{setSelectedServiceId(null);setEnquiryStage("editing");}}>← Back to {topic}</button>
    <div className="ca-service-detail-head"><div><span className="ca-eyebrow">{selectedService.industry}</span><h2>{selectedService.name}</h2></div><button type="button" style={secondary} onClick={()=>toggleSavedService(selectedService.id)}>{savedServiceIds.includes(selectedService.id)?"★ Saved":"☆ Save service"}</button></div>
    <p className="ca-service-description">{selectedService.description}</p><div className="ca-guidance-note"><strong>Before you continue</strong><p>This is Ministry service guidance and enquiry support. Check the responsible office for official requirements, fees and application decisions.</p></div>
    <section className="ca-enquiry" aria-label="Current enquiry"><div className="ca-enquiry-heading"><span className="ca-eyebrow">MINISTRY ENQUIRY</span><h3>{enquiryStage==="submitted"?"Enquiry submitted":enquiryStage==="queued"?"Enquiry saved on this device":"Tell us what you need help with"}</h3><p>{enquiryStage==="submitted"?"Your enquiry has been saved to your signed-in account.":enquiryStage==="queued"?"Your enquiry is waiting for cloud synchronisation.":"Your draft is saved on this device until you submit it."}</p></div>
     {enquiryStage==="submitted"?<div className="ca-submitted" role="status"><span className="ca-status">SUBMITTED</span><h3>Thank you. Your enquiry has been received.</h3><p>Your enquiry is now linked to your Google-signed-in Citizen Account. Keep this reference for your records:</p><strong className="ca-reference">{submittedReference}</strong><p>This confirms your enquiry was saved in Ministry OS and linked to your Citizen Account. It is not an official Ministry application, an application decision, a fee receipt or proof of eligibility.</p><div className="ca-form-actions"><button type="button" style={primary} onClick={()=>{setSection("activity");setSelectedServiceId(null);}}>View my activity →</button><button type="button" style={secondary} onClick={()=>openServiceDirectory()}>Browse another service</button></div></div>:enquiryStage==="queued"?<div className="ca-queued" role="status"><span className="ca-status ca-status-draft">SAVED ON THIS DEVICE · NOT YET SUBMITTED</span><h3>Your enquiry is safely saved here.</h3><p>It has not yet synced to your Ministry OS Citizen Account and has not been sent to an official Ministry processing system. We’ll retry when your connection is available. You can keep this reference for your records:</p><strong className="ca-reference">{submittedReference}</strong><div className="ca-form-actions"><button type="button" style={secondary} onClick={()=>{setSection("activity");setSelectedServiceId(null);}}>View activity →</button><button type="button" style={secondary} onClick={()=>void retryCitizenOutbox()}>Retry synchronisation</button></div></div>:enquiryStage!=="editing"?<div className="ca-review"><div className="ca-review-row"><span>Full name</span><strong>{currentDraft.fullName}</strong></div><div className="ca-review-row"><span>Email</span><strong>{currentDraft.email}</strong></div><div className="ca-review-row"><span>Phone</span><strong>{currentDraft.phone||"Not provided"}</strong></div><div className="ca-review-row"><span>Preferred language</span><strong>{currentDraft.preferredLanguage==="tn"?"Setswana":"English"}</strong></div><div className="ca-review-message"><span>Enquiry details</span><p>{currentDraft.message}</p></div>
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
   :requests.length?<div className="ca-request-list">{requests.map(request=><article key={request.id}><div className="ca-request-top"><div><span className="ca-eyebrow">SUBMITTED ENQUIRY</span><h3>{request.serviceName}</h3></div><span className="ca-status">{request.status}</span></div><p>{request.message}</p><small>Reference: {request.id} · {new Date(request.createdAt).toLocaleDateString()}</small></article>)}</div>
   :<div className="ca-empty"><strong>No submitted enquiries are linked to this account yet.</strong><p>When an enquiry is submitted while signed in, it will appear here. Locally saved requests are shown separately below until cloud synchronisation succeeds.</p><button type="button" style={primary} onClick={()=>openServiceDirectory()}>Browse services →</button></div>}
   {user&&pendingRequests.length>0&&<div className="ca-pending-block"><div className="ca-panel-heading"><div><span className="ca-eyebrow">SAVED LOCALLY · NOT SUBMITTED</span><h3>Waiting to synchronise</h3><p>These enquiries are saved on this device. They are not yet in the Ministry service system.</p></div></div>{pendingRequests.map(item=><article className="ca-pending-row" key={item.id}><div><strong>{item.serviceName}</strong><p>{item.message.slice(0,130)}{item.message.length>130?"…":""}</p><small>Local reference: {item.id} · Not yet submitted</small></div><div className="ca-row-actions"><button type="button" style={secondary} onClick={()=>void retryCitizenOutbox()}>Retry</button><button type="button" className="ca-danger-button" onClick={()=>discardPending(item.id)}>Clear local copy</button></div></article>)}</div>}
   <div className="ca-drafts-block"><div className="ca-panel-heading"><div><span className="ca-eyebrow">SAVED ON THIS DEVICE</span><h3>Your enquiry drafts</h3></div><span className="ca-count">{draftIds.length}</span></div>
    {draftIds.length?draftIds.map(id=>{const service=ministryServices.find(item=>item.id===id);const draft=enquiryDrafts[id];return <article className="ca-draft-row" key={id}><div><strong>{service?.name||"Ministry enquiry"}</strong><p>{draft.message?draft.message.slice(0,130)+(draft.message.length>130?"…":""):"Details started · not submitted"}</p><small>Not submitted · saved in this browser</small></div><div className="ca-row-actions"><button type="button" style={secondary} onClick={()=>openDraft(id)}>Continue →</button><button type="button" className="ca-danger-button" onClick={()=>clearDraft(id)}>Clear draft</button></div></article>;})
    :<p className="ca-muted">No enquiry drafts saved on this device.</p>}
   </div>
  </section>}

  {section==="profile"&&<section className="ca-panel ca-profile"><span className="ca-eyebrow">ACCOUNT PROFILE</span><h2>Your account details</h2>
   {!authReady?<p className="ca-muted">Checking your sign-in…</p>:user?<><div className="ca-profile-card"><span className="ca-avatar">{user.name.slice(0,1).toUpperCase()}</span><div><strong>{user.name}</strong><span>{user.email}</span><small>Signed in with Google</small></div></div><div className="ca-profile-note"><strong>About this account</strong><p>Your Google account provides access to enquiries linked to this sign-in. It does not verify legal identity, citizenship, eligibility or an official Ministry record.</p></div><button type="button" style={secondary} onClick={()=>signOut(auth)}>Sign out</button></>:<div className="ca-empty"><strong>Sign in to access your account.</strong><p>Your profile details are shown here after Google sign-in. You can still browse public Ministry services without an account.</p><button type="button" style={primary} onClick={connect} disabled={busy}>{busy?"Connecting…":"Sign in with Google"}</button></div>}
  </section>}

  <footer className="ca-footer"><span>MINISTRY OF LABOUR AND HOME AFFAIRS · BOTSWANA</span><p>Google sign-in confirms access to this account; it is not proof of legal identity or eligibility. Official applications and decisions remain with the responsible authorities.</p><Link href="/">Return to Ministry OS →</Link></footer>
 </div></main>;
}
