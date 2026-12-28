"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X, Send, ArrowUpRight } from "lucide-react";
import type { MinistryCatalogueService, MinistryCategory } from "@/lib/ministry-service-catalogue";
import MinistryFeeDisplay from "@/components/MinistryFeeDisplay";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";
import { translateMinistryText } from "@/lib/ministry-i18n";
import "@/app/ministry-service-guide.css";

type GuideMessage = { id: string; from: "citizen" | "guide"; text: string; serviceId?: string; topic?: MinistryCategory };
type Props = { services: MinistryCatalogueService[]; onOpenCitizenAccount: (serviceId?: string, topic?: MinistryCategory) => void };

const categories: MinistryCategory[] = ["Identity & life events", "Work & employment", "Immigration & permits", "Citizenship"];
const topicAliases: Record<MinistryCategory,string[]> = {
  "Identity & life events":["boitshupo le ditiragalo tsa botshelo","boitshupo","botsalo","lenyalo","loso"],
  "Work & employment":["tiro le khiro","khiro","ditshwanelo tsa badiri"],
  "Immigration & permits":["bajaki le diteseletso","bajaki","diteseletso","pasipoti","visa"],
  "Citizenship":["boagi","setifikeiti sa boagi"],
};
const quickPrompts: Array<{ label: string; query?: string; topic?: MinistryCategory }> = [
  { label: "Omang", query: "Omang" },
  { label: "Passport", query: "passport" },
  { label: "Work permit", query: "work permit" },
  { label: "Visa", query: "visa" },
  { label: "Identity & life events", topic: "Identity & life events" },
  { label: "Work & employment", topic: "Work & employment" },
  { label: "Immigration & permits", topic: "Immigration & permits" },
  { label: "Citizenship", topic: "Citizenship" },
];

function categoryFor(service: MinistryCatalogueService): MinistryCategory {
  if (service.id === "imm-citizenship") return "Citizenship";
  if (service.industry === "Employment Services" || service.industry === "Labour & Workplace") return "Work & employment";
  if (service.industry === "Immigration & Citizenship") return "Immigration & permits";
  return "Identity & life events";
}

function resolveService(query: string, services: MinistryCatalogueService[]): MinistryCatalogueService | undefined {
  const text = query.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const intents: Array<{ id: string; terms: string[] }> = [
    { id: "identity-omang", terms: ["omang", "national identity", "identity card", "id card", "lost id", "replace id", "omang e e latlhegileng", "emisetsa omang", "kopa omang", "boitshupo"] },
    { id: "identity-birth", terms: ["birth registration", "birth certificate", "register birth", "birth record", "kwadisa botsalo", "setifikeiti sa botsalo", "botsalo"] },
    { id: "identity-death", terms: ["death registration", "death certificate", "register death", "death record", "kwadisa loso", "setifikeiti sa loso", "loso"] },
    { id: "identity-marriage", terms: ["marriage registration", "marriage certificate", "marry", "marriage", "kwadiso ya lenyalo", "setifikeiti sa lenyalo", "lenyalo"] },
    { id: "imm-passport", terms: ["passport", "travel document", "lost passport", "passport renewal", "pasipoti", "pasipoti e e latlhegileng", "ntshafatsa pasipoti", "dipapasipoti"] },
    { id: "imm-permits", terms: ["work permit", "residence permit", "permit renewal", "permit application", "labour exemption", "labor exemption", "teseletso ya tiro", "teseletso ya bonno", "diteseletso tsa tiro", "kgololo ya tiro"] },
    { id: "imm-border", terms: ["visa", "immigration consultant", "border", "entry visa", "transit visa", "di visa", "di-visa", "bajaki"] },
    { id: "imm-citizenship", terms: ["citizenship", "naturalisation", "naturalization", "citizen certificate", "boagi", "setifikeiti sa boagi", "go nna moagi"] },
    { id: "employment-jobseekers", terms: ["jobseeker", "job seeker", "find a job", "employment registration", "job matching", "batla tiro", "motho yo o batlang tiro", "khiro", "ditiro"] },
    { id: "employment-employers", terms: ["employer service", "register employer", "employer", "kwadisa mohiri", "mohiri"] },
    { id: "employment-opportunities", terms: ["internship", "job opportunity", "jobs", "vacancy", "ditiro tse di bulegileng", "tiro e e bulegileng"] },
    { id: "labour-disputes", terms: ["labour dispute", "labor dispute", "workplace complaint", "conciliation", "complaint at work", "ngongorego kwa tirong", "kganetsano ya tiro", "ngongorego ya badiri", "go tlhoka tefo"] },
    { id: "labour-rights", terms: ["workers rights", "worker rights", "employment rights", "wages", "conditions of employment", "ditshwanelo tsa badiri", "madi a tiro", "tuelo ya badiri", "maemo a tiro"] },
    { id: "labour-inspections", terms: ["labour inspection", "labor inspection", "workplace inspection", "inspection", "tlhatlhobo ya tiro", "tlhatlhobo ya lefelo la tiro"] },
    { id: "labour-safety", terms: ["occupational health", "workplace safety", "unsafe workplace", "hazard", "polokesego kwa tirong", "boitekanelo kwa tirong", "lefelo le le sa sireletsegang"] },
    { id: "labour-compensation", terms: ["workers compensation", "worker compensation", "work injury", "compensation", "tuelo ya kotsi ya tiro", "kgobalo ya tiro", "phimolo ya kotsi"] },
    { id: "labour-organisations", terms: ["trade union", "employers organisation", "employers organization", "union registration", "mokgatlho wa badiri", "mekgatlho ya badiri", "kwadiso ya mokgatlho wa tiro"] },
    { id: "societies-registration", terms: ["society registration", "register society", "association registration", "register association", "church registration", "kwadisa mokgatlho", "kwadiso ya mokgatlho", "kwadisa kereke"] },
    { id: "societies-compliance", terms: ["society records", "society compliance", "update society", "direkoto tsa mokgatlho", "tlhabolola mokgatlho"] },
    { id: "libraries", terms: ["library", "libraries", "book", "laeborari", "dilaeborari", "dibuka"] },
    { id: "archives", terms: ["archives", "historical records", "national records", "mabolokelo", "direkoto tsa hisitori", "mabolokelo a setšhaba"] },
    { id: "public-assistance", terms: ["general assistance", "help", "where do i go", "which office", "thuso", "ke ya kae", "ofisi efe", "o ka nthusa"] },
    { id: "public-information", terms: ["public notice", "ministry information", "announcement", "kitsiso", "tshedimosetso ya lefapha", "dikitsiso tsa setšhaba"] },
  ];
  for (const intent of intents) {
    if (intent.terms.some(term => text.includes(term))) {
      const found = services.find(service => service.id === intent.id);
      if (found) return found;
    }
  }
  const stop = new Set(["how", "do", "i", "the", "a", "an", "for", "to", "of", "and", "my", "get", "with", "about", "please", "need", "want", "can", "is", "what", "where", "ke", "ga", "ka", "mo", "tsa", "ya", "o", "fa", "go", "na", "le", "sa", "se", "kwa", "di", "ba"]);
  const tokens = text.split(" ").filter(token => token.length > 2 && !stop.has(token));
  const scored = services.map(service => {
    const name = service.name.toLowerCase();
    const description = service.description.toLowerCase();
    const score = tokens.reduce((sum, token) => sum + (name.includes(token) ? 3 : description.includes(token) ? 1 : 0), 0);
    return { service, score };
  }).sort((a, b) => b.score - a.score);
  return scored[0]?.score ? scored[0].service : undefined;
}

function createMessage(from: GuideMessage["from"], text: string, extra: Partial<GuideMessage> = {}): GuideMessage {
  return { id: `guide-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, from, text, ...extra };
}

export default function MinistryServiceGuide({ services, onOpenCitizenAccount }: Props) {
  const [language] = useMinistryLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<GuideMessage[]>([
    { id: "welcome", from: "guide", text: "Hello. I can help you find the right Ministry service. Tell me what you need, or choose a quick topic below." },
  ]);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const activeServices = useMemo(() => services.filter(service => service.active !== false), [services]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) { inputRef.current?.focus(); wasOpen.current = true; }
    else if (wasOpen.current) { launcherRef.current?.focus(); wasOpen.current = false; }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function sendQuery(query: string, displayText?: string) {
    const text = query.trim();
    if (!text) return;
    const userMessage = createMessage("citizen", displayText ?? text);
    const match = resolveService(text, activeServices);
    const normalizedTopic = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const matchedTopic = categories.find(category => [category, ...(topicAliases[category] || [])].some(alias => normalizedTopic.includes(alias.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim())));
    const response = match
      ? createMessage("guide", `This looks like the right service: ${match.name}. I’ve included the service information and any published fee schedule below.`, { serviceId: match.id })
      : createMessage("guide", "I couldn’t match that to one specific service. You can browse the Ministry service catalogue by topic below.", { topic: matchedTopic });
    setMessages(current => [...current, userMessage, response]);
    setInput("");
  }

  function browseTopic(topic: MinistryCategory) {
    const citizenTopic = language === "tn" ? translateMinistryText(topic, "tn") : topic;
    setMessages(current => [...current, createMessage("citizen", citizenTopic), createMessage("guide", `Browse Ministry services in ${topic}.`, { topic })]);
  }

  function openService(serviceId?: string, topic?: MinistryCategory) {
    setOpen(false);
    onOpenCitizenAccount(serviceId, topic);
  }

  return <MinistryTranslationBoundary language={language}><div className="ministry-guide-root">
    {open && <section className="ministry-guide-panel" id="ministry-service-guide-panel" role="dialog" aria-modal="false" aria-labelledby="ministry-guide-title" ref={panelRef}>
      <header className="ministry-guide-header">
        <div className="ministry-guide-mark" aria-hidden="true"><MessageCircle size={18}/></div>
        <div><h2 id="ministry-guide-title">Ministry service guide</h2><p>Find a service or next step</p></div>
        <button type="button" className="ministry-guide-close" onClick={()=>setOpen(false)} aria-label="Close Ministry service guide"><X size={19}/></button>
      </header>
      <div className="ministry-guide-thread" aria-live="polite" aria-relevant="additions text">
        {messages.map(message => <div className={`ministry-guide-message ${message.from === "citizen" ? "is-citizen" : "is-guide"}`} key={message.id}>
          <p data-ministry-translate={message.from === "citizen" ? "false" : undefined}>{message.text}</p>
          {message.serviceId && (() => {
            const service = activeServices.find(item => item.id === message.serviceId);
            if (!service) return null;
            const topic = categoryFor(service);
            return <article className="ministry-guide-result">
              <span className="ministry-guide-result-kicker">{topic}</span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              {service.feeSchedule?.length ? <MinistryFeeDisplay feeSchedule={service.feeSchedule} variant="compact"/> : null}
              <button type="button" onClick={()=>openService(service.id,topic)}>Open in Citizen Account <ArrowUpRight size={15}/></button>
            </article>;
          })()}
          {message.topic && <button type="button" className="ministry-guide-topic-link" onClick={()=>openService(undefined,message.topic)}>Browse {message.topic} <ArrowUpRight size={15}/></button>}
        </div>)}
      </div>
      <div className="ministry-guide-quick-prompts" aria-label="Quick service topics">
        {quickPrompts.map(prompt => <button type="button" key={prompt.label} onClick={()=>prompt.topic?browseTopic(prompt.topic):sendQuery(prompt.query||prompt.label,language==="tn"?translateMinistryText(prompt.label,"tn"):prompt.label)}>{prompt.label}</button>)}
      </div>
      <form className="ministry-guide-compose" onSubmit={event=>{event.preventDefault();sendQuery(input);}}>
        <label className="ministry-guide-sr-only" htmlFor="ministry-guide-input">Ask about a Ministry service</label>
        <input id="ministry-guide-input" ref={inputRef} value={input} onChange={event=>setInput(event.target.value)} placeholder="What service do you need?" autoComplete="off"/>
        <button type="submit" aria-label="Send message" disabled={!input.trim()}><Send size={17}/></button>
      </form>
    </section>}
    <button ref={launcherRef} type="button" className="ministry-guide-launcher" aria-expanded={open} aria-controls="ministry-service-guide-panel" onClick={()=>setOpen(current=>!current)}>
      {open ? <X size={20}/> : <MessageCircle size={20}/>}
      <span>{open ? "Close guide" : "Need service help?"}</span>
    </button>
  </div></MinistryTranslationBoundary>;
}
