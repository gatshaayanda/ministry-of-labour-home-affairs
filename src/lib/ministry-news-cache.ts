"use client";
export type MinistryCachedNewsArticle=Record<string,unknown>&{id:string;slug:string;status:string};
export type MinistryNewsSnapshot={items:MinistryCachedNewsArticle[];savedAt:string|null;updatedAt:string|null};
const KEY="ministry:public-news-snapshot:v1";
function iso(v:unknown):unknown{if(v&&typeof v==="object"&&"toDate"in v&&typeof(v as {toDate?:unknown}).toDate==="function"){try{return((v as {toDate:()=>Date}).toDate()).toISOString()}catch{return null}}if(v&&typeof v==="object"&&"seconds"in v&&typeof(v as {seconds?:unknown}).seconds==="number")return new Date((v as {seconds:number}).seconds*1000).toISOString();return v}
function readEnvelope():MinistryNewsSnapshot{if(typeof window==="undefined")return{items:[],savedAt:null,updatedAt:null};try{const value=JSON.parse(window.localStorage.getItem(KEY)||"null") as {items?:unknown;savedAt?:unknown;updatedAt?:unknown}|null;const items=Array.isArray(value?.items)?value.items.filter((x):x is MinistryCachedNewsArticle=>!!x&&typeof x==="object"&&typeof(x as MinistryCachedNewsArticle).id==="string"&&typeof(x as MinistryCachedNewsArticle).slug==="string"&&(x as MinistryCachedNewsArticle).status==="published"):[];return{items,savedAt:typeof value?.savedAt==="string"?value.savedAt:null,updatedAt:typeof value?.updatedAt==="string"?value.updatedAt:null}}catch{return{items:[],savedAt:null,updatedAt:null}}}
export function saveMinistryNewsSnapshot<T extends {id:string;slug:string;status:string;publishedAt?:unknown;createdAt?:unknown;updatedAt?:unknown;alertExpiresAt?:unknown;imageUrl?:unknown}>(items:T[],options:{serverConfirmed?:boolean}={}){
 if(typeof window==="undefined")return;
 try{
  const previous=readEnvelope();
  const published=items.filter(item=>item.status==="published") as MinistryCachedNewsArticle[];
  let snapshotItems:MinistryCachedNewsArticle[];
  if(options.serverConfirmed===true){
   // A server-confirmed result is authoritative, including removals/unpublishes.
   snapshotItems=published;
  }else{
   // Firestore's local query cache may be empty or incomplete. Merge it into the
   // last complete saved snapshot instead of erasing articles not in that cache.
   const merged=new Map<string,MinistryCachedNewsArticle>(previous.items.map(item=>[item.id,item] as const));
   published.forEach(item=>merged.set(item.id,{...(merged.get(item.id)||{}),...item}));
   snapshotItems=[...merged.values()];
  }
  const savedAt=options.serverConfirmed===true?new Date().toISOString():previous.savedAt;
  window.localStorage.setItem(KEY,JSON.stringify({savedAt,updatedAt:new Date().toISOString(),items:snapshotItems.map(x=>({...x,publishedAt:iso(x.publishedAt),createdAt:iso(x.createdAt),updatedAt:iso(x.updatedAt),alertExpiresAt:iso(x.alertExpiresAt)}))}));
  const urls=snapshotItems.map(x=>x.imageUrl).filter((url):url is string=>typeof url==="string"&&url.startsWith("https://"));
  if(urls.length)navigator.serviceWorker?.controller?.postMessage({type:"CACHE_MEDIA",urls});
 }catch{}
}
export function loadMinistryNewsSnapshotState():MinistryNewsSnapshot{return readEnvelope()}
export function loadMinistryNewsSnapshot():MinistryCachedNewsArticle[]{return readEnvelope().items}
