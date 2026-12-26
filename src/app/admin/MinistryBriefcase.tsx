"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import MINISTRY_PRESET from "@/lib/ministry-preset";

type Section = "overview" | "enquiries" | "services";
type Service = { id:string; name:string; industry:string; description:string; active:boolean; status?:string };
type Enquiry = { id:string; citizenId:string; serviceName:string; serviceId:string; fullName:string; email?:string; phone?:string; message:string; status:string; createdAt:string };

const emptyService = { name:"", industry:"Identity & Civil Registration", description:"", active:true };
const serviceTopics = ["Identity & Civil Registration","Employment Services","Labour & Workplace","Immigration & Citizenship","Societies & Organisations","Libraries & Archives","Public Information & Assistance"];
const enquiryStatuses = ["submitted","in_review","response_sent","closed"];

export default function MinistryBriefcase() {
  const [section,setSection] = useState<Section>("overview");
  const [services,setServices] = useState<Service[]>([]);
  const [enquiries,setEnquiries] = useState<Enquiry[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [saving,setSaving] = useState(false);
  const [editingId,setEditingId] = useState<string|null>(null);
  const [form,setForm] = useState(emptyService);
  const [search,setSearch] = useState("");

  const refresh = useCallback(async () => {
    setError("");
    const [serviceSnap,requestSnap] = await Promise.all([
      getDocs(collection(db,"ministryServices")),
      getDocs(collection(db,"serviceRequests"))
    ]);
    const stored = serviceSnap.docs.map(item => ({ id:item.id, ...item.data() } as Service));
    const merged = new Map<string,Service>();
    MINISTRY_PRESET.data.services.forEach(item => merged.set(item.id,{...item,status:"published"}));
    stored.forEach(item => merged.set(item.id,item));
    setServices([...merged.values()].sort((a,b)=>a.name.localeCompare(b.name)));
    setEnquiries(requestSnap.docs.map(item=>({id:item.id,...item.data()} as Enquiry)).sort((a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||""))));
  },[]);

  useEffect(()=>{ void refresh().catch(()=>setError("Ministry records could not be loaded. Check the staff account permissions and connection.")).finally(()=>setLoading(false)); },[refresh]);

  const activeServices = useMemo(()=>services.filter(item=>item.active!==false && item.status!=="archived"),[services]);
  const openEnquiries = useMemo(()=>enquiries.filter(item=>!["closed","resolved"].includes(item.status)),[enquiries]);
  const filteredServices = useMemo(()=>services.filter(item=>(item.name+" "+item.industry).toLowerCase().includes(search.toLowerCase())),[services,search]);

  function startNewService(){setEditingId(null);setForm(emptyService);setNotice("");}
  function editService(service:Service){setEditingId(service.id);setForm({name:service.name,industry:service.industry,description:service.description,active:service.active!==false});setNotice("");}
  async function saveService(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!form.name.trim()||!form.description.trim()){setNotice("Enter a service name and public guidance description.");return;}
    setSaving(true);setNotice("");
    const id=editingId||form.name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80)+"-"+Date.now().toString(36);
    try{
      await setDoc(doc(db,"ministryServices",id),{...form,name:form.name.trim(),description:form.description.trim(),active:form.active,status:form.active?"published":"draft",updatedAt:serverTimestamp(),...(editingId?{}:{createdAt:serverTimestamp()})},{merge:true});
      await refresh();startNewService();setNotice("Service saved to the Ministry service collection.");
    }catch{setNotice("The service was not saved. Check Firestore permissions and try again.");}
    finally{setSaving(false);}
  }
  async function archiveService(service:Service){
    if(!window.confirm("Archive this service? It will no longer be marked active."))return;
    setSaving(true);setNotice("");
    try{await setDoc(doc(db,"ministryServices",service.id),{...service,active:false,status:"archived",updatedAt:serverTimestamp()},{merge:true});await refresh();setNotice("Service archived.");}
    catch{setNotice("The service could not be archived.");}
    finally{setSaving(false);}
  }
  async function updateEnquiryStatus(item:Enquiry,status:string){
    setNotice("");
    try{await updateDoc(doc(db,"serviceRequests",item.id),{status,updatedAt:new Date().toISOString(),staffUpdatedAt:serverTimestamp()});setEnquiries(current=>current.map(row=>row.id===item.id?{...row,status}:row));setNotice("Enquiry status updated.");}
    catch{setNotice("The enquiry status could not be updated. Check staff permissions.");}
  }

  return <main className="ministry-briefcase">
    <header className="mb-header">
      <Link href="/" className="mb-back">← Public Ministry site</Link>
      <div className="mb-brand"><span className="mb-mark">MI</span><div><span>MINISTRY OF LABOUR AND HOME AFFAIRS</span><strong>Ministry Briefcase</strong></div></div>
      <p>Staff workspace · Botswana</p>
    </header>
    <div className="mb-intro"><div><span className="mb-eyebrow">STAFF WORKSPACE</span><h1>Good work starts with a clear view.</h1><p>Review citizen enquiries, maintain Ministry services and manage public information from one place.</p></div><div className="mb-date">{new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div></div>
    <nav className="mb-nav" aria-label="Ministry Briefcase sections">
      <button className={section==="overview"?"active":""} onClick={()=>setSection("overview")}>Overview</button>
      <button className={section==="enquiries"?"active":""} onClick={()=>setSection("enquiries")}>Citizen enquiries <span>{openEnquiries.length}</span></button>
      <button className={section==="services"?"active":""} onClick={()=>setSection("services")}>Services</button>
      <Link href="/admin/news">Newsroom ↗</Link>
    </nav>
    {error&&<p className="mb-alert" role="alert">{error}</p>}
    {notice&&<p className="mb-notice" role="status">{notice}</p>}
    {loading?<div className="mb-panel mb-loading">Loading Ministry records…</div>:<>
      {section==="overview"&&<>
        <div className="mb-metrics">
          <article><span>OPEN ENQUIRIES</span><strong>{openEnquiries.length}</strong><small>Awaiting staff action</small></article>
          <article><span>ALL ENQUIRIES</span><strong>{enquiries.length}</strong><small>Records in Firestore</small></article>
          <article><span>ACTIVE SERVICES</span><strong>{activeServices.length}</strong><small>Current service directory baseline</small></article>
          <article><span>PUBLICATIONS</span><strong><Link href="/admin/news">Open newsroom →</Link></strong><small>Articles, drafts and notices</small></article>
        </div>
        <div className="mb-columns">
          <section className="mb-panel"><div className="mb-panel-head"><div><span className="mb-eyebrow">CITIZEN SERVICES</span><h2>Recent enquiries</h2></div><button onClick={()=>setSection("enquiries")}>View all →</button></div>
            {enquiries.slice(0,5).length?enquiries.slice(0,5).map(item=><article className="mb-enquiry-row" key={item.id}><div><strong>{item.serviceName||"Ministry enquiry"}</strong><span>{item.fullName||"Citizen"} · {item.createdAt?new Date(item.createdAt).toLocaleDateString():"Date unavailable"}</span></div><span className={"mb-status status-"+item.status}>{item.status.replaceAll("_"," ")}</span></article>):<p className="mb-empty">No citizen enquiries have been received yet.</p>}
          </section>
          <section className="mb-panel"><div className="mb-panel-head"><div><span className="mb-eyebrow">MINISTRY OPERATIONS</span><h2>Work areas</h2></div></div>
            <button className="mb-work-link" onClick={()=>setSection("services")}><span><strong>Service directory</strong><small>Review and maintain service information</small></span><b>→</b></button>
            <Link className="mb-work-link" href="/admin/news"><span><strong>Newsroom</strong><small>Write, edit and publish Ministry updates</small></span><b>→</b></Link>
            <button className="mb-work-link" onClick={()=>setSection("enquiries")}><span><strong>Citizen enquiries</strong><small>Review requests and update their status</small></span><b>→</b></button>
          </section>
        </div>
      </>}
      {section==="enquiries"&&<section className="mb-panel"><div className="mb-panel-head"><div><span className="mb-eyebrow">CITIZEN CONNECTION</span><h2>Enquiry register</h2><p>Requests submitted to the Ministry OS Citizen Account.</p></div><button onClick={()=>void refresh()}>Refresh</button></div>
        {enquiries.length?enquiries.map(item=><article className="mb-enquiry-card" key={item.id}><div className="mb-enquiry-main"><div><span className="mb-eyebrow">{item.serviceName||"Ministry enquiry"}</span><h3>{item.fullName||"Citizen"}</h3><p>{item.message}</p></div><span className={"mb-status status-"+item.status}>{item.status.replaceAll("_"," ")}</span></div><div className="mb-contact"><span>{item.email||"No email supplied"}</span><span>{item.phone||"No phone supplied"}</span><span>Reference: {item.id}</span></div><label className="mb-status-control">Enquiry status<select value={item.status||"submitted"} onChange={event=>void updateEnquiryStatus(item,event.target.value)}>{enquiryStatuses.map(status=><option value={status} key={status}>{status.replaceAll("_"," ")}</option>)}</select></label></article>):<p className="mb-empty">No citizen enquiries are available.</p>}
      </section>}
      {section==="services"&&<div className="mb-columns mb-services-layout">
        <section className="mb-panel"><div className="mb-panel-head"><div><span className="mb-eyebrow">PUBLIC SERVICE DIRECTORY</span><h2>{editingId?"Edit service":"Add a Ministry service"}</h2></div></div>
          <form className="mb-form" onSubmit={saveService}><label>Service name<input required value={form.name} onChange={event=>setForm(current=>({...current,name:event.target.value}))}/></label><label>Service area<select value={form.industry} onChange={event=>setForm(current=>({...current,industry:event.target.value}))}>{serviceTopics.map(topic=><option key={topic}>{topic}</option>)}</select></label><label>Public guidance<textarea required rows={6} value={form.description} onChange={event=>setForm(current=>({...current,description:event.target.value}))}/></label><label className="mb-check"><input type="checkbox" checked={form.active} onChange={event=>setForm(current=>({...current,active:event.target.checked}))}/> Active in service directory</label><div className="mb-actions"><button className="mb-primary" disabled={saving}>{saving?"Saving…":editingId?"Save changes":"Add service"}</button>{editingId&&<button type="button" onClick={startNewService}>Cancel</button>}</div></form>
        </section>
        <section className="mb-panel"><div className="mb-panel-head"><div><span className="mb-eyebrow">SERVICE REGISTER</span><h2>Ministry services</h2></div><span>{services.length} records</span></div><input className="mb-search" placeholder="Search services…" value={search} onChange={event=>setSearch(event.target.value)}/><div className="mb-service-list">{filteredServices.map(service=><article key={service.id}><div><strong>{service.name}</strong><span>{service.industry} · {service.active===false?"Inactive":"Active"}</span></div><div><button onClick={()=>editService(service)}>Edit</button><button onClick={()=>void archiveService(service)} disabled={saving||service.active===false}>Archive</button></div></article>)}</div>
        </section>
      </div>}
    </>}
    <footer className="mb-footer"><span>MINISTRY BRIEFCASE</span><span>Staff workspace · Access-controlled · Botswana</span></footer>
  </main>;
}
