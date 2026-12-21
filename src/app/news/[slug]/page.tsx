"use client";
import Link from "next/link";
import {useParams} from "next/navigation";
import {useEffect,useState} from "react";
import {collection,getDocs,query,where} from "firebase/firestore";
import {db} from "@/lib/firebase/client";
type Article={id:string;slug:string;title:string;summary:string;category:string;imageUrl:string;imageAlt:string;body:string;publishedAt?:{toDate?:()=>Date};status:string};
function dateLabel(value:Article["publishedAt"]){const date=value?.toDate?.();return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat("en-BW",{day:"numeric",month:"long",year:"numeric"}).format(date):"Sample article"}
export default function NewsArticle(){const params=useParams<{slug:string}>();const slug=String(params.slug||"");const[article,setArticle]=useState<Article|null>(null);const[loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("slug","==",slug),where("status","==","published"))).then(s=>{if(active)setArticle(s.empty?null:{id:s.docs[0].id,...s.docs[0].data()} as Article)}).catch(()=>{if(active)setArticle(null)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[slug]);
 if(loading)return <main className="ministry-news-article"><p>Loading article…</p></main>;
 if(!article)return <main className="ministry-news-article"><p className="ministry-news-article-top"><Link href="/news">← All Ministry news</Link></p><h1>Article not found</h1><p>This article may have been unpublished or the address may be incorrect.</p></main>;
 return <main className="ministry-news-article"><p className="ministry-news-article-top"><Link href="/news">← All Ministry news</Link></p><span className="ministry-news-kicker">{article.category||"MINISTRY UPDATE"}</span><h1>{article.title}</h1><p className="ministry-news-article-deck">{article.summary}</p><div className="ministry-news-article-byline"><span>Ministry of Labour and Home Affairs</span><time>{dateLabel(article.publishedAt)}</time></div>{article.imageUrl&&<img className="ministry-news-article-image" src={article.imageUrl} alt={article.imageAlt||""}/>}<div className="ministry-news-article-body">{(article.body||"").split(/\n\s*\n/).filter(Boolean).map((paragraph,i)=>paragraph.startsWith("## ")?<h2 key={i}>{paragraph.slice(3)}</h2>:<p key={i}>{paragraph}</p>)}</div><div className="ministry-news-related"><Link href="/news">Browse all Ministry updates →</Link></div></main>}
