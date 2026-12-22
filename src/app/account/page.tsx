"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { loadMyMinistryRequests, signInCitizenWithGoogle, type MinistryCloudRequest } from "@/lib/ministry-citizen-cloud";
import MINISTRY_PRESET from "@/lib/ministry-preset";

const topics = ["Identity & life events", "Work & employment", "Immigration & permits", "Citizenship"];
const primary: React.CSSProperties = {background:"#111827",color:"#fff",border:0,borderRadius:10,padding:"12px 16px",fontWeight:700,cursor:"pointer"};
const secondary: React.CSSProperties = {background:"#fff",color:"#111827",border:"1px solid #d0d5dd",borderRadius:10,padding:"10px 13px",fontWeight:600,cursor:"pointer"};

export default function CitizenAccountPage() {
 const [user,setUser]=useState<{name:string;email:string}|null>(null);
 const [requests,setRequests]=useState<Array<MinistryCloudRequest & {id:string}>>([]);
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[topic,setTopic]=useState(topics[0]);
 const [serviceQuery,setServiceQuery]=useState("");
 const [selectedServiceId,setSelectedServiceId]=useState<string|null>(null);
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
 return <main style={{minHeight:"100vh",background:"#f5f6f8",color:"#111827",fontFamily:"Arial,sans-serif",padding:"24px 16px 64px"}}>
  <div style={{maxWidth:900,margin:"0 auto"}}>
   <Link href="/" style={{color:"#344054",textDecoration:"none",fontSize:14}}>← Ministry OS</Link>
   <header style={{margin:"28px 0 24px",paddingBottom:22,borderBottom:"1px solid #d0d5dd"}}>
    <div style={{fontSize:12,fontWeight:700,letterSpacing:".12em",color:"#475467"}}>MINISTRY OF LABOUR AND HOME AFFAIRS</div>
    <h1 style={{fontSize:"clamp(30px,5vw,44px)",margin:"10px 0 6px",letterSpacing:"-.04em"}}>Citizen account</h1>
    <p style={{margin:0,color:"#475467",lineHeight:1.6}}>Your Ministry services and enquiries, together in one place.</p>
   </header>
   <section style={{background:"#fff",border:"1px solid #d0d5dd",borderRadius:16,padding:22,marginBottom:18}}>
    {user?<div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap"}}><div><div style={{fontSize:12,color:"#667085",fontWeight:700,letterSpacing:".08em"}}>SIGNED IN</div><h2 style={{fontSize:22,margin:"6px 0"}}>{user.name}</h2><p style={{margin:0,color:"#475467"}}>{user.email}</p></div><button onClick={()=>signOut(auth)} style={secondary}>Sign out</button></div>:<div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap"}}><div><h2 style={{fontSize:21,margin:"0 0 6px"}}>Access your account</h2><p style={{margin:0,color:"#475467",lineHeight:1.5}}>Sign in with Google to view enquiries submitted using your account.</p></div><button onClick={connect} disabled={busy} style={primary}>{busy?"Connecting…":"Sign in with Google"}</button></div>}
    {error&&<p role="alert" style={{color:"#b42318",marginBottom:0}}>{error}</p>}
   </section>
   <section style={{background:"#fff",border:"1px solid #d0d5dd",borderRadius:16,padding:22,marginBottom:18}}>
    <div style={{fontSize:12,fontWeight:700,letterSpacing:".1em",color:"#667085"}}>MINISTRY SERVICES</div><h2 style={{fontSize:23,margin:"8px 0 16px"}}>What do you need help with?</h2>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>{topics.map(item=><button key={item} onClick={()=>{setTopic(item);setSelectedServiceId(null);setServiceQuery("");}} aria-pressed={topic===item} style={{...secondary,background:topic===item?"#111827":"#fff",color:topic===item?"#fff":"#111827",borderColor:topic===item?"#111827":"#d0d5dd"}}>{item}</button>)}</div>
    <p style={{color:"#475467",lineHeight:1.6,margin:"0 0 16px"}}>Selected service area: <strong style={{color:"#111827"}}>{topic}</strong></p>
    <label style={{display:"grid",gap:7,fontWeight:700,fontSize:14,marginBottom:16}}>Search Ministry services<input type="search" value={serviceQuery} onChange={event=>setServiceQuery(event.target.value)} placeholder="e.g. passport, birth, wages" style={{width:"100%",boxSizing:"border-box",padding:"12px 14px",border:"1px solid #d0d5dd",borderRadius:10,fontSize:16,fontWeight:400}} /></label>
    {selectedService?<article style={{border:"1px solid #d0d5dd",borderRadius:12,padding:16,background:"#f9fafb"}}><button type="button" onClick={()=>setSelectedServiceId(null)} style={{...secondary,marginBottom:12}}>← Back to {topic}</button><div style={{fontSize:12,fontWeight:700,color:"#667085"}}>{selectedService.industry}</div><h3 style={{fontSize:20,margin:"6px 0 10px"}}>{selectedService.name}</h3><p style={{color:"#475467",lineHeight:1.6,margin:0}}>{selectedService.description}</p><p style={{fontSize:13,color:"#475467",lineHeight:1.5,marginBottom:0}}>This service is selected for your Ministry journey. Enquiry details and submission are the next implementation step.</p></article>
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
