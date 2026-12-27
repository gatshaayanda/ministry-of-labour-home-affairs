"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {collection,getDocs,query,where} from "firebase/firestore";
import {AlertTriangle,Info,X} from "lucide-react";
import {db} from "@/lib/firebase/client";
type Article={id:string;slug:string;title:string;summary:string;status:string;siteAlert?:boolean;alertLevel?:"info"|"urgent";alertExpiresAt?:string|{toDate?:()=>Date};publishedAt?:string|{toDate?:()=>Date}};
function dateValue(value:Article["publishedAt"]|Article["alertExpiresAt"]){if(!value)return 0;const date=typeof value==="string"?(value.length===10&&value[4]==="-"&&value[7]==="-"?new Date(value+"T23:59:59+02:00"):new Date(value)):value.toDate?.();return date&&!Number.isNaN(date.getTime())?date.getTime():0}
export default function MinistryAnnouncementAlert(){
 const[article,setArticle]=useState<Article|null>(null);const[dismissed,setDismissed]=useState(false);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("status","==","published"))).then(snapshot=>{if(!active)return;const now=Date.now();const current=snapshot.docs.map(doc=>({id:doc.id,...doc.data()} as Article)).filter(item=>item.siteAlert===true&&(!item.alertExpiresAt||dateValue(item.alertExpiresAt)>=now)).sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt))[0]||null;setArticle(current);if(current){try{setDismissed(window.localStorage.getItem("ministry-site-alert-dismissed:"+current.id)==="true")}catch{setDismissed(false)}}}).catch(()=>{if(active)setArticle(null)});return()=>{active=false}},[]);
 if(!article||dismissed)return null;const urgent=article.alertLevel==="urgent";
 return <aside className={"ministry-announcement-alert"+(urgent?" is-urgent":" is-info")} role={urgent?"alert":"status"} aria-live={urgent?"assertive":"polite"}>
  <span className="ministry-announcement-alert-icon" aria-hidden="true">{urgent?<AlertTriangle size={19}/>:<Info size={19}/>}</span>
  <div className="ministry-announcement-alert-copy"><span className="ministry-announcement-alert-label">{urgent?"IMPORTANT MINISTRY NOTICE":"MINISTRY ANNOUNCEMENT"}</span><strong>{article.title}</strong><p>{article.summary}</p><Link href={`/news/${article.slug}`}>Read announcement <span aria-hidden="true">→</span></Link></div>
  <button type="button" className="ministry-announcement-alert-dismiss" aria-label="Dismiss this announcement" onClick={()=>{try{window.localStorage.setItem("ministry-site-alert-dismissed:"+article.id,"true")}catch{/* optional */}setDismissed(true)}}><X size={18}/></button>
 </aside>;
}
