"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import ReceiptDocument, { type ReceiptProfile } from "@/app/ReceiptDocument";
import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { loadMyMinistryRequests } from "@/lib/ministry-citizen-cloud";

const { useUploadThing } = generateReactHelpers<OurFileRouter>();

export type AccountAttachment = { name: string; url: string; type: string; size: number };
export type AccountMessage = { id: string; from: "customer" | "studio"; text: string; createdAt: string; attachment?: AccountAttachment };
export type WorkspaceOrder = { id: string; serviceId: string; serviceName: string; serviceItems?: { id: string; name: string; price: number }[]; whatsapp?: string; notificationOptIn?: boolean; price: number; quotedPrice?: number; originalPrice?: number; discountAmount?: number; discountCode?: string; receiptNo?: string; paidAmount?: number; paidAt?: string; paymentStatus?: "Unpaid" | "Partially paid (demo)" | "Paid (demo)"; dueDate: string; customerName: string; email: string; brief: string; status: string; createdAt: string; statusUpdatedAt?: string; messages?: AccountMessage[] };

type DiscountClaim = { id: string; email: string; code: string; amount: number; lapTime: number; createdAt: string; status: "Available" | "Redeemed" };
type Props = {
  businessName: string;
  currency: string;
  orders: WorkspaceOrder[];
  discountClaims: DiscountClaim[];
  receiptProfile?: ReceiptProfile;
  accentColor: string;
  secondaryColor: string;
  highlightColor: string;
  availability: "available" | "limited" | "unavailable";
  customerName?: string;
  email: string;
  setEmail: (email: string) => void;
  online: boolean;
  announcement: string;
  announcementActive: boolean;
  onBrowse: () => void;
  onUpdateOrder: (orderId: string, update: (order: WorkspaceOrder) => WorkspaceOrder, notice: string) => void;
  children?: ReactNode;
  requestForm?: ReactNode;
  onNewRequest: () => void;
  selectedServices: { id: string; name: string; price: number; custom?: boolean }[];
  onRemoveSelected: (id: string) => void;
  onContinueRequest: () => void;
  ministryTopic?: string;
  ministryServices?: { id: string; name: string; industry?: string; description: string; active: boolean }[];
  onSelectMinistryService?: (serviceId: string) => void;
  onChangeMinistryTopic?: (topic: string) => void;
};

const prettyDate = (value: string) => { try { return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }); } catch { return value; } };

export default function AccountWorkspace({ businessName, currency, orders, discountClaims, receiptProfile, accentColor, secondaryColor, highlightColor, availability, customerName, email, setEmail, online, announcement, announcementActive, onBrowse, onUpdateOrder, children, requestForm, onNewRequest, selectedServices, onRemoveSelected, onContinueRequest, ministryTopic = "Identity & life events", ministryServices = [], onSelectMinistryService, onChangeMinistryTopic }: Props) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [uploadingOrder, setUploadingOrder] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadNotice, setUploadNotice] = useState("");
  const [openThread, setOpenThread] = useState<string | null>(null);
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [basketOpen, setBasketOpen] = useState(false);
  const [lookupOpen, setLookupOpen] = useState(false);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [ministryQuery, setMinistryQuery] = useState("");
  const [ministryServiceId, setMinistryServiceId] = useState<string | null>(null);
  const [ministryRequests, setMinistryRequests] = useState<Array<{ id: string; serviceName: string; message?: string; status: string; createdAt: string }>>([]);
  const [ministryRequestsError, setMinistryRequestsError] = useState("");
  const isMinistryAccount = /ministry of labour and home affairs/i.test(businessName);
  const money = (amount: number) => new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);
  useEffect(() => { const timer = window.setInterval(() => setClockNow(Date.now()), 60000); return () => window.clearInterval(timer); }, []);
  const normalizedEmail = email.trim().toLowerCase();
  const filteredOrders = useMemo(() => normalizedEmail ? orders.filter(order => order.email.trim().toLowerCase() === normalizedEmail) : [], [orders, normalizedEmail]);
  const matchingRewards = useMemo(() => normalizedEmail ? discountClaims.filter(claim => claim.email.trim().toLowerCase() === normalizedEmail) : [], [discountClaims, normalizedEmail]);
  const openOrders = filteredOrders.filter(order => !["Completed", "Declined", "Cancelled"].includes(order.status)).length;
  const currentOrder = filteredOrders.find(order => !["Completed", "Declined", "Cancelled"].includes(order.status)) || filteredOrders[0];
  const newUpdates = filteredOrders.reduce((count, order) => count + (order.messages || []).filter(message => message.from === "studio").length, 0);
  const accountUpdates = useMemo(() => filteredOrders.flatMap(order => [
    { id: order.id + ":status", title: order.serviceName + " · " + order.status, detail: order.status === "New request" ? "Your request has been received on this device and is awaiting review." : "Current request status", createdAt: order.statusUpdatedAt || order.createdAt, kind: "status" as const },
    ...(order.messages || []).filter(message => message.from === "studio").map(message => ({ id: message.id, title: "Message from " + businessName, detail: message.text || (message.attachment ? "A file was shared with your request." : "A new request message is available."), createdAt: message.createdAt, kind: "message" as const }))
  ]).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()).slice(0, 6), [filteredOrders, businessName]);
  const monogram = businessName.trim().split(/\\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "B";
  useEffect(() => {
    if (!isMinistryAccount) return;
    let active = true;
    void loadMyMinistryRequests().then(items => {
      if (active) { setMinistryRequests(items); setMinistryRequestsError(""); }
    }).catch(() => { if (active) setMinistryRequestsError("Your saved requests could not be loaded. Check your connection and try again."); });
    return () => { active = false; };
  }, [isMinistryAccount, orders.length]);



  function sendMessage(order: WorkspaceOrder, attachment?: AccountAttachment) {
    const messageText = (drafts[order.id] || "").trim();
    if (!messageText && !attachment) { setUploadNotice("Write a message or attach a file before sending."); return; }
    const message: AccountMessage = { id: "MSG-" + Date.now().toString(36), from: "customer", text: messageText, createdAt: new Date().toISOString(), ...(attachment ? { attachment } : {}) };
    onUpdateOrder(order.id, current => ({ ...current, messages: [...(current.messages || []), message] }), "Message saved in this browser's demo thread. The business can see it in the Admin demo on this device.");
    setDrafts(current => ({ ...current, [order.id]: "" }));
    setUploadNotice("Message added to this local demo conversation.");
    setOpenThread(order.id);
  }

  async function attachFile(order: WorkspaceOrder, event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const accepted = file.type.startsWith("image/") || file.type.startsWith("video/") || file.type === "application/pdf";
    if (!accepted) { setUploadNotice("Choose an image, video or PDF file."); event.target.value = ""; return; }
    const max = file.type.startsWith("video/") ? 16 * 1024 * 1024 : 4 * 1024 * 1024;
    if (file.size > max) { setUploadNotice(file.type.startsWith("video/") ? "Videos must be 16 MB or smaller." : "Images and PDFs must be 4 MB or smaller."); event.target.value = ""; return; }
    if (!online || !navigator.onLine) { setUploadNotice("Offline: text messages can still be saved locally, but file uploads need internet. Nothing was uploaded."); event.target.value = ""; return; }
    setUploadingOrder(order.id); setUploadProgress(0); setUploadNotice("Uploading attachment. Keep this page open.");
    try {
      const uploaded = await startUpload([file]);
      const result = uploaded?.[0];
      const url = result?.ufsUrl || result?.url;
      if (!url) { setUploadNotice("Upload completed without a file link. Please try again."); setUploadingOrder(null); return; }
      sendMessage(order, { name: file.name, url, type: file.type, size: file.size });
      setUploadNotice("Attachment uploaded and added to the local demo conversation.");
    } catch {
      setUploadNotice("Upload failed. Check your connection and try again; the message was not sent.");
    } finally {
      setUploadingOrder(null); setUploadProgress(0); event.target.value = "";
    }
  }

  const availabilityLabel = availability === "available" ? "Service guidance available" : availability === "limited" ? "Limited availability" : "Currently unavailable";
  const availabilityColor = availability === "available" ? "#16866a" : availability === "limited" ? "#b7791f" : "#c04444";
  const customerGreeting = customerName?.trim() || currentOrder?.customerName || "there";
  const careMessage = !currentOrder ? "Your next Ministry enquiry will appear here once you submit it." : ["New request", "Received"].includes(currentOrder.status) ? "We've received your request. Ministry OS will show updates when they become available." : ["Completed", "Declined", "Cancelled"].includes(currentOrder.status) ? "This request has reached its latest status. You can open the details whenever you need them." : "Your enquiry is in the Ministry assistance workflow. Check here for the latest available update.";
  const lastBusinessUpdate = currentOrder ? [...(currentOrder.messages || [])].filter(message => message.from === "studio").sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]?.createdAt || currentOrder.statusUpdatedAt : undefined;
  const formatShortDate = (value: string) => { try { return new Date(value).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); } catch { return value; } };
  const timeAgo = (value: string) => { const minutes = Math.max(0, Math.floor((clockNow - new Date(value).getTime()) / 60000)); if (!Number.isFinite(minutes)) return formatShortDate(value); if (minutes < 1) return "just now"; if (minutes < 60) return minutes + " min ago"; const hours = Math.floor(minutes / 60); if (hours < 24) return hours + (hours === 1 ? " hour ago" : " hours ago"); const days = Math.floor(hours / 24); return days + (days === 1 ? " day ago" : " days ago"); };

  const { startUpload, isUploading } = useUploadThing("fileUploader", {
    onUploadProgress: progress => setUploadProgress(Math.max(0, Math.min(100, Math.round(progress)))),
    onUploadError: error => { setUploadNotice(error.message || "Upload failed. Your message has not been sent."); setUploadingOrder(null); setUploadProgress(0); },
  });

  if (isMinistryAccount) {
    const topicIndustries: Record<string, string[]> = {
      "Identity & life events": ["Identity & Civil Registration"],
      "Work & employment": ["Employment Services", "Labour & Workplace"],
      "Immigration & permits": ["Immigration & Citizenship"],
      "Citizenship": ["Immigration & Citizenship"],
    };
    const topicServices = ministryServices.filter(service => {
      if (ministryTopic === "All services") return true;
      if (ministryTopic === "Citizenship") return service.id === "imm-citizenship";
      if (ministryTopic === "Immigration & permits") return service.industry === "Immigration & Citizenship" && service.id !== "imm-citizenship";
      return (topicIndustries[ministryTopic] || []).includes(service.industry || "");
    });
    const visibleServices = topicServices.filter(service => (service.name + " " + service.description).toLowerCase().includes(ministryQuery.trim().toLowerCase()));
    const detailService = ministryServices.find(service => service.id === ministryServiceId);
    const topics = ["Identity & life events", "Work & employment", "Immigration & permits", "Citizenship"];
    return <section className="sd-citizen-journey sd-wrap" aria-labelledby="sd-citizen-title">
      <header className="sd-citizen-masthead">
        <div><span className="sd-citizen-mark" aria-hidden="true">MI</span><div><span>MINISTRY OF LABOUR AND HOME AFFAIRS</span><strong>Citizen account</strong></div></div>
        <span className="sd-citizen-session">Explore first · Sign in when you submit</span>
      </header>
      <div className="sd-citizen-heading">
        <div><span className="sd-kicker">YOUR MINISTRY JOURNEY</span><h1 id="sd-citizen-title">What do you need help with?</h1><p>Choose a topic, explore the services and prepare your enquiry. You only need Google sign-in when you are ready to submit.</p></div>
        <button type="button" onClick={onBrowse}>Back to Ministry home</button>
      </div>
      <nav className="sd-citizen-topic-nav" aria-label="Choose a Ministry topic">
        {topics.map(topic => <button key={topic} type="button" aria-pressed={ministryTopic === topic} onClick={() => { onChangeMinistryTopic?.(topic); setMinistryServiceId(null); setMinistryQuery(""); }}>{topic}</button>)}
      </nav>
      {detailService ? <section className="sd-citizen-service-detail" aria-labelledby="sd-citizen-service-title">
        <button type="button" className="sd-citizen-back" onClick={() => setMinistryServiceId(null)}>← Back to {ministryTopic}</button>
        <span className="sd-kicker">{detailService.industry || "MINISTRY SERVICE"}</span>
        <h2 id="sd-citizen-service-title">{detailService.name}</h2>
        <p className="sd-citizen-service-description">{detailService.description}</p>
        <div className="sd-citizen-guidance-grid">
          <article><strong>What this service covers</strong><p>{detailService.description}</p></article>
          <article><strong>Requirements and documents</strong><p>Detailed, service-specific requirements have not yet been published in this prototype. Check the official Ministry guidance before travelling or submitting documents.</p></article>
          <article><strong>Steps and responsible office</strong><p>The official steps, responsible office, contact details and any applicable fees must be confirmed with the Ministry. This page does not invent or confirm them.</p></article>
        </div>
        <div className="sd-citizen-detail-actions"><button type="button" className="sd-citizen-primary" onClick={() => onSelectMinistryService?.(detailService.id)}>{selectedServices.some(item => item.id === detailService.id) ? "Add another enquiry detail" : "Add this service to my enquiry"} →</button><span>No government fee is quoted here.</span></div>
      </section> : <>
        <div className="sd-citizen-service-heading"><div><span className="sd-kicker">EXPLORE SERVICES</span><h2>{ministryTopic}</h2><p>These are the service areas currently listed for this topic.</p></div><label>Search this topic<input value={ministryQuery} onChange={event => setMinistryQuery(event.target.value)} placeholder="e.g. passport, birth, wages" /></label></div>
        {visibleServices.length ? <div className="sd-citizen-service-list">{visibleServices.map(service => <article key={service.id}>
          <div><span>{service.industry || "Ministry service"}</span><h3>{service.name}</h3><p>{service.description}</p></div>
          <button type="button" onClick={() => setMinistryServiceId(service.id)}>View service details →</button>
        </article>)}</div> : <div className="sd-citizen-empty"><strong>No matching service in this topic.</strong><p>Try another word or choose a different topic above.</p></div>}
      </>}
      {selectedServices.length > 0 && <section className="sd-citizen-selection" aria-label="Your enquiry selection">
        <div><span className="sd-kicker">YOUR ENQUIRY</span><strong>{selectedServices.length} service{selectedServices.length === 1 ? "" : "s"} selected</strong><p>{selectedServices.map(item => item.name).join(" · ")}</p></div>
        <button type="button" className="sd-citizen-primary" onClick={onContinueRequest}>Continue to prepare enquiry →</button>
      </section>}
      {requestForm}
      <section className="sd-citizen-history" aria-labelledby="sd-citizen-history-title">
        <div><span className="sd-kicker">YOUR ACCOUNT</span><h2 id="sd-citizen-history-title">Your submitted requests</h2><p>Requests submitted with Google sign-in are linked to that account and can be retrieved when you return with the same account.</p></div>
        {ministryRequestsError && <p className="sd-citizen-error" role="alert">{ministryRequestsError}</p>}
        {ministryRequests.length ? <div className="sd-citizen-request-list">{ministryRequests.map(request => <article key={request.id}><div><strong>{request.serviceName}</strong><span>{prettyDate(request.createdAt)}</span>{request.message && <p>{request.message}</p>}</div><div><b>{request.status === "submitted" ? "Submitted" : request.status}</b><small>Reference: {request.id}</small></div></article>)}</div> : <p className="sd-citizen-history-empty">No Google-account requests are available to show yet. You can explore services without signing in.</p>}
        <p className="sd-citizen-boundary">This prototype can save an enquiry to your Firebase Citizen Account. The live Ministry staff response, messaging and status-update workflow is not yet connected. A Google account confirms sign-in, not legal identity or eligibility.</p>
      </section>
    </section>;
  }

  return <section className="sd-account sd-account-inside sd-wrap sd-account-compact" style={{ "--account-brand": accentColor, "--account-secondary": secondaryColor, "--account-highlight": highlightColor } as React.CSSProperties}>
    <header className="sd-account-masthead">
      <div className="sd-account-brand-lockup">
        <span className="sd-account-brand-mark" aria-hidden="true">{monogram}<span className="sd-account-heart">♥</span></span>
        <div><span className="sd-account-overline">{businessName}</span><strong>Citizen account</strong></div>
      </div>
      <span className="sd-account-ready"><span aria-hidden="true">●</span> Guest session</span>
    </header>

    <div className="sd-account-compact-intro">
      <div><span className="sd-kicker">YOUR MINISTRY ACCOUNT</span><h1>Dumela, {customerGreeting}.</h1><p>Your Ministry enquiries, requests and updates in one place.</p></div>
      <button className="sd-account-store-link" onClick={onBrowse}>← Services</button>
    </div>

    <section className="sd-care-card" aria-labelledby="sd-care-title">
      <div className="sd-care-topline"><div className="sd-care-heading"><span className="sd-kicker">YOUR CITIZEN SERVICES</span><h2 id="sd-care-title">Current enquiry</h2></div><span className="sd-availability" style={{ "--availability-color": availabilityColor } as React.CSSProperties}><i />{availabilityLabel}</span></div>
      {currentOrder ? <>
        <div className="sd-care-request"><div><span className="sd-care-label">REQUEST DETAILS</span><h3>{currentOrder.serviceItems?.length ? currentOrder.serviceItems.map(item => item.name).join(" + ") : currentOrder.serviceName}</h3><p>Received {timeAgo(currentOrder.createdAt)} · {formatShortDate(currentOrder.createdAt)} · {typeof currentOrder.quotedPrice === "number" ? "Proposed quote · " + money(currentOrder.quotedPrice) : currentOrder.serviceItems?.some(item => item.price === 0) ? (isMinistryAccount ? "No government fee is quoted here" : "Quote to be confirmed") : "Catalogue estimate · " + money(currentOrder.price)}</p></div><span className="sd-care-status">{isMinistryAccount && currentOrder.status === "New request" ? "Received" : currentOrder.status}</span></div>
        <div className="sd-care-next"><span className="sd-care-label">WHAT HAPPENS NEXT</span><strong>{currentOrder.status === "New request" ? "Ministry review" : currentOrder.status === "Completed" ? "Request completed" : currentOrder.status === "Declined" ? "Request closed" : currentOrder.status === "Quote ready" ? "Your review" : currentOrder.status === "Reviewing" ? "Ministry review" : currentOrder.status === "In progress" ? "Assistance in progress" : "Assistance in progress"}</strong><p>{careMessage}</p>{lastBusinessUpdate && <small>Last Ministry update · {formatShortDate(lastBusinessUpdate)}</small>}</div>
        <button type="button" className="sd-care-conversation" onClick={() => { setOpenThread(currentOrder.id); document.getElementById("care-request-" + currentOrder.id)?.scrollIntoView({behavior:"smooth",block:"start"}); }}>Open conversation <span>↗</span></button>
      </> : <div className="sd-care-next sd-care-empty-state"><strong>Your next step starts here.</strong><p>{careMessage}</p><button type="button" className="sd-care-empty-action" onClick={selectedServices.length ? onContinueRequest : onBrowse}><span className="sd-care-action-mark" aria-hidden="true">{selectedServices.length ? "✓" : "＋"}</span><span className="sd-care-action-copy"><strong>{selectedServices.length ? `Continue with ${selectedServices.length} selected ${selectedServices.length === 1 ? "item" : "items"}` : "Browse Ministry services"}</strong><small>{selectedServices.length ? selectedServices.some(item => item.custom || item.price <= 0) ? "Review your request · Price to be confirmed" : `Review your request · ${money(selectedServices.reduce((sum, item) => sum + item.price, 0))}` : "Find guidance and choose a service"}</small></span><span className="sd-care-action-arrow" aria-hidden="true">→</span></button></div>}
    </section>

    <div className={"sd-account-quick-stats" + (!currentOrder || selectedServices.length ? " has-no-action" : "")} aria-label="Account summary">
      <div><strong>{openOrders}</strong><span>Active {openOrders === 1 ? "request" : "requests"}</span></div>
      <div><strong>{newUpdates}</strong><span>Ministry {newUpdates === 1 ? "update" : "updates"}</span></div>
      {currentOrder && !selectedServices.length && <button type="button" onClick={onNewRequest}>＋ Start another request</button>}
    </div>

    {selectedServices.length > 0 && <details className="sd-account-basket" open={basketOpen} onToggle={event => setBasketOpen(event.currentTarget.open)}>
      <summary><span>Selected for your next request · {selectedServices.length} {selectedServices.length === 1 ? "item" : "items"} · {selectedServices.some(item=>item.custom) ? "Quote required" : money(selectedServices.reduce((sum,item)=>sum+item.price,0))}</span><b>Edit</b></summary>
      <div className="sd-account-basket-body"><ul>{selectedServices.map(item=><li key={item.id}><span><strong>{item.name}</strong><small>{item.custom ? "Custom item · quote required" : item.price > 0 ? money(item.price) : "Price to be confirmed"}</small></span><button type="button" onClick={()=>onRemoveSelected(item.id)} aria-label={`Remove ${item.name}`}>Remove</button></li>)}</ul><div className="sd-account-basket-actions"><button type="button" className="sd-button sd-primary" onClick={onContinueRequest}>Continue with selected items →</button><button type="button" className="sd-account-secondary-action" onClick={onBrowse}>＋ Browse more services</button></div></div>
    </details>}

    {requestForm}

    <nav className="sd-account-quick-links" aria-label="Your account">
      <div><span className="sd-kicker">YOUR ACCOUNT</span><strong>View details</strong></div>
      <a href="#care-requests">Requests</a>
      <button type="button" onClick={() => { if (currentOrder) { setOpenThread(currentOrder.id); window.setTimeout(() => document.getElementById("care-messages-" + currentOrder.id)?.scrollIntoView({behavior:"smooth",block:"start"}), 120); } else document.getElementById("care-requests")?.scrollIntoView({behavior:"smooth"}); }}>Messages</button>
      <button type="button" onClick={() => { if (currentOrder) { setOpenThread(currentOrder.id); window.setTimeout(() => document.getElementById("care-receipts-" + currentOrder.id)?.scrollIntoView({behavior:"smooth",block:"start"}), 120); } else document.getElementById("care-requests")?.scrollIntoView({behavior:"smooth"}); }}>Receipts</button>
      <button type="button" onClick={() => { setRewardsOpen(true); window.setTimeout(() => document.getElementById("care-rewards")?.scrollIntoView({behavior:"smooth",block:"start"}), 80); }}>Rewards</button>
    </nav>

    <section className="sd-account-detail-section" id="care-requests">
      <div className="sd-account-detail-heading"><div><span className="sd-kicker">RECENT ACTIVITY</span><h2>Your updates</h2></div><span>{accountUpdates.length} updates</span></div>
      {accountUpdates.length ? <ol className="sd-care-feed">{accountUpdates.slice(0,5).map(update=><li key={update.id}><span className={update.kind === "message" ? "is-message" : "is-status"} aria-hidden="true">{update.kind === "message" ? "✉" : "♥"}</span><div><strong>{update.title}</strong><p>{update.detail}</p>{update.createdAt && <time>{formatShortDate(update.createdAt)}</time>}</div></li>)}</ol> : <p className="sd-account-notification-empty">Your updates will appear here when the Ministry responds or changes your request status.</p>}
      {filteredOrders.length > 0 && <div className="sd-care-request-list">{filteredOrders.map(order => {
        const messages = order.messages || [];
        const expanded = openThread === order.id;
        return <details className="sd-care-request-detail" id={"care-request-" + order.id} key={order.id} open={expanded}>
          <summary><span><strong>{order.serviceName}</strong><small>{order.id} · {order.status}</small></span><b>View details</b></summary>
          <div className="sd-care-request-body">
            <p><strong>Submitted:</strong> {prettyDate(order.createdAt)}</p>
            {order.serviceItems?.length ? <p><strong>Selected:</strong> {order.serviceItems.map(item => `${item.name} · ${item.price > 0 ? money(item.price) : isMinistryAccount ? "No fee quoted" : order.quotedPrice ? "included in quote" : "price to be confirmed"}`).join(", ")}</p> : null}
            {order.whatsapp ? <p><strong>Phone:</strong> {order.whatsapp}</p> : null}
            {order.dueDate && <p><strong>Appointment preference:</strong> {order.dueDate}</p>}
            {order.brief && <p>{order.brief}</p>}
            {order.discountAmount ? <p className="sd-account-reward-line">Store reward · {money(order.discountAmount)} off</p> : null}
            <div className="sd-account-order-actions"><span>{messages.length} {messages.length === 1 ? "message" : "messages"}</span><button className="sd-account-secondary-action" type="button" aria-expanded={expanded} onClick={() => setOpenThread(expanded ? null : order.id)}>{expanded ? "Close conversation" : "Open conversation →"}</button></div>
            <div id={"care-receipts-" + order.id}><ReceiptDocument businessName={businessName} currency={currency} accentColor={accentColor} receiptProfile={receiptProfile} order={isMinistryAccount && order.status === "New request" ? { ...order, status: "Received" } : order} /></div>
            {expanded && <section className="sd-account-conversation" id={"care-messages-" + order.id} aria-label={`Conversation for ${order.serviceName}`}>
              <div className="sd-account-conversation-heading"><div><span className="sd-kicker">YOUR CONVERSATION</span><h4>{order.serviceName}</h4></div></div>
              <p className="sd-account-demo-explainer">Messages are saved in this browser and appear in the Ministry workspace on this device. They are not emailed or sent to a remote team.</p>
              <div className="sd-account-messages" aria-live="polite">{messages.length ? messages.map(message => <article key={message.id} className={`sd-account-message is-${message.from}`}><div><strong>{message.from === "customer" ? "You" : businessName}</strong><time>{prettyDate(message.createdAt)}</time></div>{message.text && <p>{message.text}</p>}{message.attachment && <a href={message.attachment.url} target="_blank" rel="noreferrer">↗ {message.attachment.name} · Open attachment</a>}</article>) : <p className="sd-account-message-empty">No messages yet. Send a question to start the conversation.</p>}</div>
              <form className="sd-account-composer" onSubmit={event => { event.preventDefault(); sendMessage(order); }}>
                <label htmlFor={`account-message-${order.id}`}>Write a message<textarea id={`account-message-${order.id}`} rows={3} maxLength={1200} value={drafts[order.id] || ""} onChange={event => setDrafts(current => ({ ...current, [order.id]: event.target.value }))} placeholder="Ask a question about this request…" /></label>
                <div className="sd-account-composer-actions"><label className="sd-account-attach">＋ Attach file<input type="file" accept="image/*,video/*,application/pdf" disabled={isUploading || !online} onChange={event => attachFile(order, event)} /></label><button className="sd-button sd-primary" type="submit" disabled={isUploading || !(drafts[order.id] || "").trim()}>Send message</button></div>
                {uploadingOrder === order.id && <div className="sd-media-progress" role="status"><div className="sd-media-progress-copy"><strong>Uploading attachment</strong><span>{uploadProgress}%</span></div><div className="sd-media-progress-track" role="progressbar" aria-label="Attachment upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={uploadProgress}><span style={{ width: uploadProgress + "%" }} /></div></div>}
              </form>
            </section>}
          </div>
        </details>;
      })}</div>}
    </section>

    <details className="sd-account-collapsible" id="care-rewards" open={rewardsOpen} onToggle={event => setRewardsOpen(event.currentTarget.open)}><summary><span>Rewards</span><b>{matchingRewards.length ? `${matchingRewards.length} available` : "View details"}</b></summary><div><p>Rewards earned in the Store are linked to this email.</p>{matchingRewards.map(claim => <article key={claim.id}><strong>{claim.code}</strong><b>{money(claim.amount)} off</b><span>{claim.status}</span></article>)}{matchingRewards.length === 0 && <p className="sd-account-notification-empty">Rewards earned in the Store will appear here when linked to your email address.</p>}</div></details>

    {announcementActive && announcement.trim() && <aside className="sd-account-announcement"><span className="sd-kicker">FROM {businessName.toUpperCase()}</span><h3>Ministry notice</h3><p>{announcement}</p></aside>}
    {uploadNotice && <p className="sd-account-feedback" role="status">{uploadNotice}</p>}

    <details className="sd-account-lookup-compact" open={lookupOpen} onToggle={event => setLookupOpen(event.currentTarget.open)}><summary>{normalizedEmail ? "Using " + email : "Find your account"} <b>Change email</b></summary><div><label htmlFor="account-email">Email used on your request</label><input id="account-email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Enter your email address" autoComplete="email" /><p>This browser uses your Firebase guest session to retrieve requests. Changing devices requires an approved sign-in method.</p></div></details>

    {children && <details className="sd-account-collapsible sd-account-optional-feature"><summary><span>Optional rewards experience</span><b>Explore</b></summary><div>{children}</div></details>}
    <p className="sd-account-boundary">Your Ministry request records are saved to Firebase when connected. If you submit while offline, the request is held on this device and synchronises when connectivity returns. This guest session is browser-bound, is not legal identity verification and cannot yet restore your account on another device. Messages and attachments remain subject to the current device-based workspace until their cloud workflows are enabled.</p>
  </section>;
}
