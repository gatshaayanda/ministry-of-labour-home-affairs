"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { ArrowRight } from "lucide-react";
import { db } from "@/lib/firebase/client";

type Article = { id:string; slug:string; title:string; summary:string; category:string; imageUrl:string; imageAlt:string; publishedAt?:{toDate?:()=>Date}|string; status:string };
const samples:Article[]=[
 {id:"sample-1",slug:"sample-ministry-update",title:"A Ministry update will appear here",summary:"A short introduction to a public information update, written in clear language for citizens.",category:"MINISTRY UPDATE",imageUrl:"",imageAlt:"",status:"published"},
 {id:"sample-2",slug:"sample-service-information",title:"Understanding a public service change",summary:"Use this space to explain what has changed, who it affects and what people should do next.",category:"SERVICE INFORMATION",imageUrl:"",imageAlt:"",status:"published"},
 {id:"sample-3",slug:"sample-public-guidance",title:"Information to help you prepare",summary:"Practical guidance can help people understand requirements before visiting a Ministry office.",category:"PUBLIC GUIDANCE",imageUrl:"",imageAlt:"",status:"published"}
];
function dateValue(value:Article["publishedAt"]){if(!value)return 0;const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?date.getTime():0}
function dateLabel(value:Article["publishedAt"]){if(!value)return "Sample";const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat("en-BW",{day:"numeric",month:"short",year:"numeric"}).format(date):"Recently published"}
function imageStyle(url:string){return url?{backgroundImage:`url("${url}")`,backgroundSize:"cover",backgroundPosition:"center"}:{}}
export default function MinistryNewsPreview(){
 const [articles,setArticles]=useState<Article[]>([]);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("status","==","published"))).then(snapshot=>{if(!active)return;const items=snapshot.docs.map(doc=>({id:doc.id,...doc.data()} as Article)).sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt)).slice(0,3);setArticles(items)}).catch(()=>{if(active)setArticles([])});return()=>{active=false}},[]);
 const items=articles.length?articles:samples;
 const card=(article:Article,leadCard=false)=><Link key={article.id} href={`/news/${article.slug}`} className={leadCard?"ministry-news-lead":"ministry-news-side"}>
  <span className="ministry-news-image" role="img" aria-label={article.imageAlt||"Illustrative Ministry news artwork"} style={imageStyle(article.imageUrl)}/>
  <span className={leadCard?"ministry-news-lead-copy":"ministry-news-copy"}>
   <span className="ministry-news-meta">{article.category||"MINISTRY UPDATE"} <time>{dateLabel(article.publishedAt)}</time></span>
   {!article.publishedAt&&<span className="ministry-news-sample">SAMPLE CONTENT · NOT AN OFFICIAL NOTICE</span>}
   <strong className={leadCard?"ministry-news-lead-title":""}>{article.title}</strong>
   <span className="ministry-news-summary">{article.summary}</span>
   <span className="ministry-news-read">Read article <ArrowRight size={15}/></span>
  </span>
 </Link>;
 return <section className="ministry-news" aria-labelledby="ministry-news-title"><div className="ministry-news-wrap">
  <div className="ministry-news-head"><div><span className="ministry-news-kicker">NEWS &amp; UPDATES</span><h2 id="ministry-news-title">What is happening at the Ministry?</h2><p>Official announcements, public information and updates from across the Ministry.</p></div><Link className="ministry-news-all" href="/news">Visit the newsroom <ArrowRight size={16}/></Link></div>
  <div className="ministry-news-grid">{card(items[0],true)}<div className="ministry-news-side-stack">{items.slice(1,3).map(item=>card(item))}</div></div>
 </div></section>
}
