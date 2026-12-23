"use client";

import "./citizen-account.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { loadMyMinistryRequests, signInCitizenWithGoogle, type MinistryCloudRequest } from "@/lib/ministry-citizen-cloud";
import MINISTRY_PRESET from "@/lib/ministry-preset";

const topics = ["Identity & life events", "Work & employment", "Immigration & permits", "Citizenship"];
const primary: React.CSSProperties = {background:"#111827",color:"#fff",border:0,borderRadius:10,padding:"12px 16px",fontWeight:700,cursor:"pointer"};
const secondary: React.CSSProperties = {background:"#fff",color:"#111827",border:"1px solid #d0d5dd",borderRadius:10,padding:"10px 13px",fontWeight:600,cursor:"pointer"};
type CitizenEnquiryDraft = { fullName: string; email: string; phone: string; message: string; preferredLanguage: "en" | "tn" };
const CITIZEN_DRAFTS_KEY = "ministry:citizen-enquiry-drafts:v1";
const emptyDraft: CitizenEnquiryDraft = { fullName: "", email: "", phone: "", message: "", preferredLanguage: "en" };

export default function CitizenAccountPage() {
 const [user,setUser]=useState<{name:string;email:string}|null>(null);
 const [requests,setRequests]=useState<Array<MinistryCloudRequest & {id:string}>>([]);
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[topic,setTopic]=useState(topics[0]);
 const [serviceQuery,setServiceQuery]=useState("");
 const [selectedServiceId,setSelectedServiceId]=useState<string|null>(null);
 const [enquiryDrafts,setEnquiryDrafts]=useState<Record<string,CitizenEnquiryDraft>>(()=>{try{const raw=typeof window!=="undefined"?window.localStorage.getItem(CITIZEN_DRAFTS_KEY):null;return raw?JSON.parse(raw) as Record<string,CitizenEnquiryDraft>:{};}catch{return {};}});
 const [enquiryStage,setEnquiryStage]=useState<"editing"|"review"|"ready">("editing");
 const currentDraft=selectedServiceId?enquiryDrafts[selectedServiceId]||emptyDraft:emptyDraft;
 function updateCurrentDraft(field:keyof CitizenEnquiryDraft,value:string){if(!selectedServiceId)return;setEnquiryDrafts(current=>({...current,[selectedServiceId]:{...(current[selectedServiceId]||emptyDraft),[field]:value}}));}
 useEffect(()=>{try{window.localStorage.setItem(CITIZEN_DRAFTS_KEY,JSON.stringify(enquiryDrafts));}catch{}},[enquiryDrafts]);
 const ministryServices=MINISTRY_PRESET.data.services.filter(service=>service.active);
 const topicIndustries:Record<string,string[]>={
  "Identity & life events":["Identity & Civil Registration"],
  "Work & employment":["Employment Services","Labour & Workplace"],
  "Immigration & permits":["Immigration & Citizenship"],
  "Citizenship":["Immigration & Citizenship"],
 };
 const topicServices=ministryServices.filter(service=>topic==="Citizenship"?service.id==="imm-citizenship":topic==="Immigration & permits"?service.industry==="Immigration & Citizenship"&&service.id!=="imm-citizenship":(topicIndustries[topic]||[]).includes(service.industry));
 const visibleServices=topicServices.filter(service=>(service.name+" "+service.description).toLowerCase().includes(serviceQuery.trim().toLowerCase()));
 const selectedService=ministryServices.find(service=>service.id===selectedServiceId);
 useEffect(()=>{
  const selected=new URLSearchParams(window.location.search).get("topic");
  if(selected&&topics.includes(selected))setTopic(selected);
  return onAuthStateChanged(auth,async current=>{
   if(!current||current.isAnonymous){setUser(null);setRequests([]);return;}
   setUser({name:current.displayName||"Citizen",email:current.email||""});
   try{setRequests(await loadMyMinistryRequests());setError("")}
   catch{setError("Your enquiries could not be loaded. Please try again.")}
  });
 },[]);
 async function connect(){setBusy(true);setError("");try{await signInCitizenWithGoogle()}catch(e){setError(e instanceof Error?e.message:"Sign-in could not be completed.")}finally{setBusy(false)}}
 return <main className="citizen-account-shell" style={{minHeight:"100vh",background:"#f5f6f8",color:"#111827",fontFamily:"Arial,sans-serif",padding:"24px 16px 64px"}}>
  <div style={{maxWidth:900,margin:"0 auto"}}>
   <Link href="/" style={{color:"#344054",textDecoration:"none",fontSize:14}}>← Ministry OS</Link>
   <header style={{margin:"28px 0 24px",paddingBottom:22,borderBottom:"1px solid #d0d5dd"}}>
    <div style={{fontSize:12,fontWeight:700,letterSpacing:".12em",color:"#475467"}}>MINISTRY OF LABOUR AND HOME AFFAIRS</div>
    <h1 style={{fontSize:"clamp(30px,5vw,44px)",margin:"10px 0 6px",letterSpacing:"-.04em"}}>Your Ministry. Your services. Your account.</h1>
    <p style={{margin:0,color:"#475467",lineHeight:1.6}}>Find the service you need, prepare an enquiry, and securely access the enquiries connected to your account.</p>
   </header>
   <section style={{background:"#fff",border:"1px solid #d0d5dd",borderRadius:16,padding:22,marginBottom:18}}>
    {user?<div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap"}}><div><div style={{fontSize:12,color:"#667085",fontWeight:700,letterSpacing:".08em"}}>SIGNED IN</div><h2 style={{fontSize:22,margin:"6px 0"}}>{user.name}</h2><p style={{margin:0,color:"#475467"}}>{user.email}</p></div><button onClick={()=>signOut(auth)} style={secondary}>Sign out</button></div>:<div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap"}}><div><h2 style={{fontSize:21,margin:"0 0 6px"}}>Access your account</h2><p style={{margin:0,color:"#475467",lineHeight:1.5}}>Sign in with Google to view enquiries submitted using your account.</p></div><button onClick={connect} disabled={busy} style={primary}>{busy?"Connecting…":"Sign in with Google"}</button></div>}
    {error&&<p role="alert" style={{color:"#b42318",marginBottom:0}}>{error}</p>}
   </section>
   <section style={{background:"#fff",border:"1px solid #d0d5dd",borderRadius:16,padding:22,marginBottom:18}}>
    <div style={{fontSize:12,fontWeight:700,letterSpacing:".1em",color:"#667085"}}>MINISTRY SERVICES</div><h2 style={{fontSize:23,margin:"8px 0 16px"}}>What do you need help with?</h2>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>{topics.map(item=><button key={item} onClick={()=>{setTopic(item);setSelectedServiceId(null);setEnquiryStage("editing");setServiceQuery("");}} aria-pressed={topic===item} style={{...secondary,background:topic===item?"#111827":"#fff",color:topic===item?"#fff":"#111827",borderColor:topic===item?"#111827":"#d0d5dd"}}>{item}</button>)}</div>
    <p style={{color:"#475467",lineHeight:1.6,margin:"0 0 16px"}}>Selected service area: <strong style={{color:"#111827"}}>{topic}</strong></p>
    <label style={{display:"grid",gap:7,fontWeight:700,fontSize:14,marginBottom:16}}>Search Ministry services<input type="search" value={serviceQuery} onChange={event=>setServiceQuery(event.target.value)} placeholder="e.g. passport, birth, wages" style={{width:"100%",boxSizing:"border-box",padding:"12px 14px",border:"1px solid #d0d5dd",borderRadius:10,fontSize:16,fontWeight:400}} /></label>
    {selectedService?<article style={{border:"1px solid #d0d5dd",borderRadius:12,padding:16,background:"#f9fafb"}}><button type="button" onClick={()=>{setSelectedServiceId(null);setEnquiryStage("editing");}} style={{...secondary,marginBottom:12}}>← Back to {topic}</button><div style={{fontSize:12,fontWeight:700,color:"#667085"}}>{selectedService.industry}</div><h3 style={{fontSize:20,margin:"6px 0 10px"}}>{selectedService.name}</h3><p style={{color:"#475467",lineHeight:1.6,margin:"0 0 16px"}}>{selectedService.description}</p><section aria-label="Current enquiry" style={{borderTop:"1px solid #d0d5dd",paddingTop:16}}><div style={{fontSize:12,fontWeight:700,letterSpacing:".08em",color:"#475467"}}>CURRENT ENQUIRY</div><h4 style={{fontSize:18,margin:"6px 0 12px"}}>{selectedService.name}</h4>{enquiryStage!=="editing"?<div><p style={{lineHeight:1.6}}><strong>Full name:</strong> {currentDraft.fullName}</p><p style={{lineHeight:1.6}}><strong>Email:</strong> {currentDraft.email}</p><p style={{lineHeight:1.6}}><strong>Phone:</strong> {currentDraft.phone||"Not provided"}</p><p style={{lineHeight:1.6}}><strong>Preferred language:</strong> {currentDraft.preferredLanguage==="tn"?"Setswana":"English"}</p><p style={{lineHeight:1.6,whiteSpace:"pre-wrap"}}><strong>Enquiry details:</strong> {currentDraft.message}</p><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:16}}><button type="button" style={secondary} onClick={()=>setEnquiryStage("editing")}>Edit details</button>{enquiryStage==="review"?<button type="button" style={primary} disabled={!currentDraft.fullName.trim()||!currentDraft.email.trim()||!currentDraft.message.trim()} onClick={()=>setEnquiryStage("ready")}>Continue →</button>:<button type="button" style={primary} onClick={()=>setEnquiryStage("review")}>Back to review</button>}</div><p style={{fontSize:13,color:"#475467",lineHeight:1.5,marginBottom:0}}>{enquiryStage==="ready"?"Your enquiry details are reviewed and ready to carry into the next step. Sign-in, secure submission and acknowledgement are not connected yet.":"Your draft is saved on this device. Submission and acknowledgement will be added in the next step."}</p></div>:<form onSubmit={event=>{event.preventDefault();setEnquiryStage("review");}} style={{display:"grid",gap:12}}><label style={{display:"grid",gap:6,fontSize:14,fontWeight:700}}>Full name<input required maxLength={100} value={currentDraft.fullName} onChange={event=>updateCurrentDraft("fullName",event.target.value)} autoComplete="name" style={{padding:"11px 12px",border:"1px solid #d0d5dd",borderRadius:9,fontSize:16,fontWeight:400}} /></label><label style={{display:"grid",gap:6,fontSize:14,fontWeight:700}}>Email address<input type="email" required maxLength={254} value={currentDraft.email} onChange={event=>updateCurrentDraft("email",event.target.value)} autoComplete="email" style={{padding:"11px 12px",border:"1px solid #d0d5dd",borderRadius:9,fontSize:16,fontWeight:400}} /></label><label style={{display:"grid",gap:6,fontSize:14,fontWeight:700}}>Phone number (optional)<input type="tel" maxLength={40} value={currentDraft.phone} onChange={event=>updateCurrentDraft("phone",event.target.value)} autoComplete="tel" style={{padding:"11px 12px",border:"1px solid #d0d5dd",borderRadius:9,fontSize:16,fontWeight:400}} /></label><label style={{display:"grid",gap:6,fontSize:14,fontWeight:700}}>Preferred language<select value={currentDraft.preferredLanguage} onChange={event=>updateCurrentDraft("preferredLanguage",event.target.value as "en"|"tn")} style={{padding:"11px 12px",border:"1px solid #d0d5dd",borderRadius:9,fontSize:16,fontWeight:400}}><option value="en">English</option><option value="tn">Setswana</option></select></label><label style={{display:"grid",gap:6,fontSize:14,fontWeight:700}}>What do you need help with?<textarea required maxLength={4000} rows={5} value={currentDraft.message} onChange={event=>updateCurrentDraft("message",event.target.value)} placeholder="Describe your enquiry. Please avoid sharing unnecessary sensitive information." style={{padding:"11px 12px",border:"1px solid #d0d5dd",borderRadius:9,fontSize:16,fontWeight:400,resize:"vertical"}} /></label><div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",flexWrap:"wrap"}}><span style={{fontSize:13,color:"#475467"}}>Draft saves automatically on this device.</span><button type="submit" style={primary}>Review enquiry →</button></div></form>}</section></article>
    :visibleServices.length?<div style={{display:"grid",gap:10}}>{visibleServices.map(service=><article key={service.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:14,flexWrap:"wrap",border:"1px solid #e4e7ec",borderRadius:12,padding:14}}><div style={{minWidth:0,flex:"1 1 220px"}}><div style={{fontSize:12,color:"#667085",fontWeight:700}}>{service.industry}</div><h3 style={{fontSize:17,margin:"5px 0"}}>{service.name}</h3><p style={{fontSize:14,color:"#475467",lineHeight:1.5,margin:0}}>{service.description}</p></div><button type="button" onClick={()=>setSelectedServiceId(service.id)} style={primary}>View service →</button></article>)}</div>
    :<div role="status" style={{border:"1px solid #e4e7ec",borderRadius:12,padding:16}}><strong>No matching services found.</strong><p style={{color:"#475467",margin:"8px 0"}}>Try another search or choose a different topic.</p><button type="button" onClick={()=>setServiceQuery("")} style={secondary}>Clear search</button></div>}
   </section>
   <section style={{background:"#fff",border:"1px solid #d0d5dd",borderRadius:16,padding:22}}>
    <div style={{fontSize:12,fontWeight:700,letterSpacing:".1em",color:"#667085"}}>YOUR ACCOUNT</div><h2 style={{fontSize:23,margin:"8px 0 16px"}}>Your enquiries</h2>
    {!user?<p style={{color:"#475467",lineHeight:1.6}}>Sign in to securely retrieve enquiries linked to your Google account.</p>:requests.length?<div style={{display:"grid",gap:12}}>{requests.map(request=><article key={request.id} style={{border:"1px solid #e4e7ec",borderRadius:12,padding:16}}><div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><strong>{request.serviceName}</strong><span style={{fontSize:13,color:"#475467"}}>{request.status}</span></div><p style={{color:"#475467",margin:"8px 0"}}>{request.message}</p><small style={{color:"#667085"}}>Reference: {request.id}</small></article>)}</div>:<p style={{color:"#475467",lineHeight:1.6}}>No enquiries are linked to this account yet. When you submit a Ministry enquiry while signed in, it will appear here.</p>}
   </section>
   <p style={{fontSize:12,color:"#667085",lineHeight:1.6,marginTop:20}}>A Google account confirms sign-in, not legal identity or eligibility. Official applications and decisions remain with the responsible authorities.</p>
  </div>
 </main>;
}
