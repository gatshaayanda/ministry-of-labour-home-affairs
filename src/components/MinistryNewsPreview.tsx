"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {collection,getDocs,query,where} from "firebase/firestore";
import {ArrowRight,Newspaper} from "lucide-react";
import {db} from "@/lib/firebase/client";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import {useMinistryLanguage} from "@/lib/useMinistryLanguage";
import {translateMinistryText} from "@/lib/ministry-i18n";
import {loadMinistryNewsSnapshot,saveMinistryNewsSnapshot} from "@/lib/ministry-news-cache";
type Article={id:string;slug:string;title:string;titleSetswana?:string;summary:string;summarySetswana?:string;category:string;categorySetswana?:string;body?:string;bodySetswana?:string;publishedAt?:{toDate?:()=>Date}|string;status:string};
function dateValue(value:Article["publishedAt"]){if(!value)return 0;const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?date.getTime():0}
function dateLabel(value:Article["publishedAt"],language:"en"|"tn"="en"){if(!value)return "Latest updates";const date=typeof value==="string"?new Date(value):value.toDate?.();return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat(language==="tn"?"tn-BW":"en-BW",{day:"numeric",month:"short",year:"numeric"}).format(date):"Recently published"}
export default function MinistryNewsPreview(){
 const[language]=useMinistryLanguage();
 const[article,setArticle]=useState<Article|null>(null);
 const[articleOpen,setArticleOpen]=useState(false);
 useEffect(()=>{let active=true;void getDocs(query(collection(db,"ministryNews"),where("status","==","published"))).then(snapshot=>{if(!active)return;const items=snapshot.docs.map(doc=>({id:doc.id,...doc.data()} as Article));saveMinistryNewsSnapshot(items,{serverConfirmed:!snapshot.metadata.fromCache});const saved=loadMinistryNewsSnapshot() as Article[];const preferred=snapshot.metadata.fromCache&&saved.length?saved:items;setArticle(preferred.sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt))[0]||null)}).catch(()=>{if(active)setArticle((loadMinistryNewsSnapshot() as Article[]).sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt))[0]||null)});return()=>{active=false}},[]);
 return <MinistryTranslationBoundary language={language}><section className="ministry-news-card-section" aria-labelledby="ministry-news-card-title"><div className="ministry-news-card-wrap">
  <div className="ministry-news-card-mark" aria-hidden="true"><Newspaper size={24}/></div>
  <div className="ministry-news-card-copy"><span className="ministry-news-card-kicker">NEWS &amp; ANNOUNCEMENTS</span><h2 id="ministry-news-card-title">Ministry News</h2>
  {article?<><p className="ministry-news-card-meta" data-ministry-translate={language==="tn"&&article.categorySetswana?.trim()?"false":undefined}>{language==="tn"?(article.categorySetswana||translateMinistryText(article.category||"MINISTRY UPDATE","tn")):(article.category||"MINISTRY UPDATE")} · {dateLabel(article.publishedAt,language)}</p><p className="ministry-news-card-latest" data-ministry-translate={language==="tn"&&article.titleSetswana?.trim()?"false":undefined}>{language==="tn"?(article.titleSetswana||translateMinistryText(article.title,"tn")):article.title}</p><p data-ministry-translate={language==="tn"&&article.summarySetswana?.trim()?"false":undefined}>{language==="tn"?(article.summarySetswana||translateMinistryText(article.summary,"tn")):article.summary}</p><button type="button" className="ministry-news-card-link" aria-expanded={articleOpen} aria-controls="ministry-latest-news-article" onClick={()=>setArticleOpen(value=>!value)}>{articleOpen?"Close article":"Read latest update"} <ArrowRight size={16}/></button>{articleOpen&&<article id="ministry-latest-news-article" className="ministry-news-card-expanded" aria-label="Latest published Ministry update"><h3>{language==="tn"?(article.titleSetswana||translateMinistryText(article.title,"tn")):article.title}</h3><p>{language==="tn"?(article.summarySetswana||translateMinistryText(article.summary,"tn")):article.summary}</p>{(language==="tn"?(article.bodySetswana||article.body||""):(article.body||"")).split(/\\n\\s*\\n/).filter(Boolean).map((paragraph,index)=>paragraph.startsWith("## ")?<h4 key={index}>{paragraph.slice(3)}</h4>:<p key={index}>{paragraph}</p>)}{!article.body&&!article.bodySetswana&&<p>Only the headline and summary were saved on this device. Reconnect to load the full article.</p>}</article>}</>:<p>Read official announcements, public notices and updates from the Ministry.</p>}
  </div><Link href="/news" prefetch={false} onClick={event=>{event.preventDefault();window.location.assign(event.currentTarget.href)}} className="ministry-news-card-all">Visit News Centre <ArrowRight size={16}/></Link>
 </div></section></MinistryTranslationBoundary>;
}
