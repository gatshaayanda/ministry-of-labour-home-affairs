"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
import {collection,getDocs,query,where} from "firebase/firestore";
import {db} from "@/lib/firebase/client";
import {ArrowRight,Search,X} from "lucide-react";
type Article={id:string;slug:string;title:string;summary:string;category:string;imageUrl:string;imageAlt:string;publishedAt?:{toDate?:()=>Date}|string;status:string};
const samples:Article[]=[
 {id:"sample-1",slug:"sample-ministry-update",title:"A Ministry update will appear here",summary:"A short introduction to a public information update, written in clear language for citizens.",category:"MINISTRY UPDATE",imageUrl:"",imageAlt:"",status:"published"},
 {id:"sample-2",slug:"sample-service-information",title:"Understanding a public service change",summary:"Use this space to explain what has changed, who it affects and what people should do next.",category:"SERVICE INFORMATION",imageUrl:"",imageAlt:"",status:"published"},
 {id:"sample-3",slug:"sample-public-guidance",title:"Information to help you prepare",summary:"Practical guidance can help people understand requirements before visiting a Ministry office.",category:"PUBLIC GUIDANCE",imageUrl:"",imageAlt:"",status:"published"}
];
function dateLabel(value:Article["publishedAt"]){if(!value)return "Sample";const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat("en-BW",{day:"numeric",month:"short",year:"numeric"}).format(date):"Recently published"}
export default function NewsArchive(){
 const[items,setItems]=useState<Article[]>([]);const[category,setCategory]=useState("All topics");const[search,setSearch]=useState("");const[loading,setLoading]=useState(true);const[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("status","==","published"))).then(s=>{if(active)setItems(s.docs.map(d=>({id:d.id,...d.data()} as Article)).sort((a,b)=>{const date=(v:Article["publishedAt"])=>{const d=typeof v==="string"?new Date(v):v?.toDate?.();return d&&!Number.isNaN(d.getTime())?d.getTime():0};return date(b.publishedAt)-date(a.publishedAt)}))}).catch(()=>{if(active){setItems([]);setFailed(true)}}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);
 const source=items.length?items:samples;
 const categories=useMemo(()=>["All topics",...Array.from(new Set(source.map(a=>a.category).filter(Boolean)))],[source]);
 const shown=source.filter(a=>(category==="All topics"||a.category===category)&&[a.title,a.summary,a.category].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
 return <main><section className="ministry-news-archive"><div className="ministry-news-wrap">
  <p className="ministry-news-article-top"><Link href="/">← Ministry home</Link></p>
  <div className="ministry-news-head"><div><span className="ministry-news-kicker">MINISTRY NEWSROOM</span><h1>News and updates</h1><p>Read Ministry announcements, service information and public guidance in one place.</p></div></div>
  <div className="ministry-news-tools"><label className="ministry-news-search"><Search size={18}/><span className="sr-only">Search Ministry news</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search news and updates"/></label>{search&&<button className="ministry-news-clear" type="button" onClick={()=>setSearch("")}><X size={15}/> Clear search</button>}</div>
  <div className="ministry-news-topics" aria-label="Filter news by topic">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} aria-pressed={category===c}>{c}</button>)}</div>
  {loading?<p className="ministry-news-feedback" role="status">Loading Ministry updates…</p>:failed?<div className="ministry-news-empty" role="status">The newsroom could not be loaded. Check your connection and try again.</div>:shown.length?<><p className="ministry-news-result-count" aria-live="polite">{items.length?shown.length+" published "+(shown.length===1?"article":"articles"):"Illustrative sample articles"}{!items.length&&<span className="ministry-news-sample">SAMPLE CONTENT · NOT OFFICIAL NOTICES</span>}</p><div className="ministry-news-archive-grid">{shown.map(a=><Link href={`/news/${a.slug}`} className="ministry-news-archive-card" key={a.id}><span className="ministry-news-image" role="img" aria-label={a.imageAlt||"Illustrative Ministry news artwork"} style={a.imageUrl?{backgroundImage:`url("${a.imageUrl}")`,backgroundSize:"cover",backgroundPosition:"center"}:{}}/><span className="ministry-news-copy"><span className="ministry-news-meta">{a.category} <time>{dateLabel(a.publishedAt)}</time></span>{!a.publishedAt&&<span className="ministry-news-sample">SAMPLE CONTENT</span>}<strong>{a.title}</strong><span className="ministry-news-summary">{a.summary}</span><span className="ministry-news-read">Read article <ArrowRight size={15}/></span></span></Link>)}</div></>:<div className="ministry-news-empty">No articles match that search and topic. Try a different word or choose “All topics”.</div>}
 </div></section></main>
}
