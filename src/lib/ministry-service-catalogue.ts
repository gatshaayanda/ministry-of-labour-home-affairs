"use client";
import { collection, getDocs, getDocsFromCache } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import MINISTRY_PRESET from "@/lib/ministry-preset";
import type { MinistryFeeRecord } from "@/lib/ministry-fees";

export type MinistryCatalogueService = Omit<(typeof MINISTRY_PRESET.data.services)[number], "feeSchedule"> & { feeSchedule?: MinistryFeeRecord[]; feeType?: "none" | "fixed" | "varies"; feeAmount?: number | string; feeDescription?: string; feeSource?: string };
export const MINISTRY_CATEGORIES = ["Identity & life events","Work & employment","Immigration & permits","Citizenship"] as const;
export type MinistryCategory = (typeof MINISTRY_CATEGORIES)[number];
export const MINISTRY_CATEGORY_GROUPS: Record<string,string[]> = {
 "Identity & life events":["Identity & Civil Registration"],
 "Work & employment":["Employment Services","Labour & Workplace"],
 "Immigration & permits":["Immigration & Citizenship"],
 "Citizenship":["Immigration & Citizenship"],
};
export const MINISTRY_CATEGORY_DESCRIPTIONS: Record<string,string> = {
 "Identity & life events":"Get or replace an Omang. Register a birth, marriage or death.",
 "Work & employment":"Find work information, understand your rights or get workplace support.",
 "Immigration & permits":"Find information about passports, visas, work and residence permits.",
 "Citizenship":"Learn about citizenship applications, certificates and related matters.",
};
export function ministryServiceMatchesCategory(service:Pick<MinistryCatalogueService,"id"|"industry">,category:string):boolean {
 if(category==="Citizenship")return service.id==="imm-citizenship";
 if(category==="Immigration & permits")return service.industry==="Immigration & Citizenship"&&service.id!=="imm-citizenship";
 return (MINISTRY_CATEGORY_GROUPS[category]||[]).includes(service.industry||"");
}
/** Shared published catalogue for the public homepage and Citizen Account. */
export const MINISTRY_BUNDLED_SERVICES: MinistryCatalogueService[] = MINISTRY_PRESET.data.services.filter(service=>service.active) as MinistryCatalogueService[];

export async function loadMinistryServiceCatalogue():Promise<MinistryCatalogueService[]> {
 const fallback=MINISTRY_BUNDLED_SERVICES;
 const cacheKey="ministry:published-service-catalogue:v2";
 const cached=(()=>{try{const raw=typeof window!=="undefined"?window.localStorage.getItem(cacheKey):null;const value=raw?JSON.parse(raw):null;return Array.isArray(value)?value as MinistryCatalogueService[]:fallback}catch{return fallback}})();
 try {
  const servicesQuery=collection(db,"ministryServices");
  let snapshot;
  try { snapshot=await getDocs(servicesQuery); }
  catch {
   try { snapshot=await getDocsFromCache(servicesQuery); }
   catch { return cached; }
  }
  const merged=new Map<string,MinistryCatalogueService>();
  fallback.forEach(service=>merged.set(service.id,service));
  snapshot.docs.forEach(item=>{
   const record=item.data() as Record<string,unknown>;
   if(record.status!=="published"||record.active===false){merged.delete(item.id);return;}
   const base=merged.get(item.id);
   const service={
    ...(base||{id:item.id,name:typeof record.name==="string"?record.name:"Ministry service",industry:typeof record.industry==="string"?record.industry:"Public service",description:typeof record.description==="string"?record.description:"Service information provided by the Ministry.",price:0,media:"",mediaType:"image",active:true}),
    ...record,id:item.id,
    price:typeof record.price==="number"?record.price:base?.price??0,
    media:typeof record.media==="string"?record.media:base?.media??"",
    mediaType:record.mediaType==="video"?"video":"image",
    feeSchedule:Array.isArray(record.feeSchedule)?record.feeSchedule as MinistryFeeRecord[]:base?.feeSchedule,
    active:true,
   } as MinistryCatalogueService;
   merged.set(item.id,service);
  });
  const result=[...merged.values()].filter(service=>service.active);
  try{if(typeof window!=="undefined")window.localStorage.setItem(cacheKey,JSON.stringify(result));}catch{}
  return result;
 } catch { return cached; }
}
