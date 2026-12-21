"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { ArrowRight } from "lucide-react";
import { db } from "@/lib/firebase/client";

type Article = { id:string; slug:string; title:string; summary:string; category:string; imageUrl:string; imageAlt:string; publishedAt?:{toDate?:()=>Date}|string; status:string };
const sample:Article={id:"sample",slug:"sample-update",title:"A new Ministry update will appear here",summary:"This is sample content showing how Ministry announcements and public information will be presented. Replace it with an approved article before launch.",category:"MINISTRY UPDATE",imageUrl:"",imageAlt:"",status:"published"};
function dateValue(value:Article["publishedAt"]){if(!value)return 0;const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?date.getTime():0}
function dateLabel(value:Article["publishedAt"]){if(!value)return "Sample";const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat("en-BW",{day:"numeric",month:"short",year:"numeric"}).format(date):"Recently published";}
function imageStyle(url:string){return url?{backgroundImage:`url("${url}")`,backgroundSize:"cover",backgroundPosition:"center"}:{}}
export default function MinistryNewsPreview(){
 const [articles,setArticles]=useState<Article[]>([]);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("status","==","published"))).then(snapshot=>{if(!active)return;const items=snapshot.docs.map(doc=>({id:doc.id,...doc.data()} as Article)).sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt)).slice(0,3);setArticles(items)}).catch(()=>{if(active)setArticles([])});return()=>{active=false}},[]);
 const items=articles.length?articles:[sample];
 const lead=items[0],side=items.slice(1,3);
 const card=(article:Article,leadCard=false)=><Link key={article.id} href={`/news/${article.slug}`} className={leadCard?"ministry-news-lead":"ministry-news-side"}>
  <span className="ministry-news-image" role="img" aria-label={article.imageAlt||"Ministry news image"} style={imageStyle(article.imageUrl)}/>
  <span className={leadCard?"ministry-news-lead-copy":"ministry-news-copy"}>
   <span className="ministry-news-meta">{article.category||"MINISTRY UPDATE"} <time>{dateLabel(article.publishedAt)}</time></span>
   {article.id==="sample"&&<span className="ministry-news-sample">SAMPLE CONTENT</span>}
   <strong className={leadCard?"ministry-news-lead-title":""} style={leadCard?{font:"700 clamp(1.45rem,2.5vw,2.15rem)/1.12 Georgia,serif",display:"block",margin:"11px 0 9px"}:undefined}>{article.title}</strong>
   <span className="ministry-news-summary">{article.summary}</span>
   <span className="ministry-news-read">Read update <ArrowRight size={15}/></span>
  </span>
 </Link>;
 return <section className="ministry-news" aria-labelledby="ministry-news-title"><div className="ministry-news-wrap">
  <div className="ministry-news-head"><div><span className="ministry-news-kicker">NEWS &amp; UPDATES</span><h2 id="ministry-news-title">What is happening at the Ministry?</h2><p>Official announcements, public information and updates from across the Ministry.</p></div><Link className="ministry-news-all" href="/news">All Ministry news <ArrowRight size={16}/></Link></div>
  <div className="ministry-news-grid">{card(lead,true)}<div className="ministry-news-side-stack">{side.length?side.map(item=>card(item)):card(sample)}</div></div>
 </div></section>
}
