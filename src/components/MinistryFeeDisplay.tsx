"use client";

import type { MinistryFeeRecord } from "@/lib/ministry-fees";
import { formatMinistryFee, resolveMinistryFeeSchedule, summarizeMinistryFees } from "@/lib/ministry-fees";
import "@/app/ministry-fees.css";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";

export default function MinistryFeeDisplay({ feeSchedule, variant = "detail" }: { feeSchedule?: MinistryFeeRecord[]; variant?: "compact" | "detail" }) {
  const [language] = useMinistryLanguage();
  if (!feeSchedule?.length) return null;
  const sections = resolveMinistryFeeSchedule(feeSchedule);
  const summary = summarizeMinistryFees(feeSchedule);
  if (variant === "compact") {
    return <MinistryTranslationBoundary language={language}><div className="mf-summary" aria-label="Service fee information">
      <span className="mf-summary-label">Fee</span>
      <strong>{summary}</strong>
      {sections.upcoming[0] && <small>New rates from {sections.upcoming[0].effectiveFrom}</small>}
    </div></MinistryTranslationBoundary>;
  }
  const renderRows = (rows: MinistryFeeRecord[]) => rows.map(row => <article className="mf-row" key={row.id}>
    <div className="mf-row-main">
      <div className="mf-row-heading"><strong>{row.label}</strong><b>{formatMinistryFee(row)}</b></div>
      {row.details && <p>{row.details}</p>}
      <div className="mf-row-meta">
        {row.effectiveFrom && <span>{row.effectiveTo ? `${row.effectiveFrom} – ${row.effectiveTo}` : `Effective ${row.effectiveFrom}`}</span>}
        {row.verifiedAt && <span>Verified {row.verifiedAt}</span>}
        {row.sourceUrl && <a href={row.sourceUrl} target="_blank" rel="noreferrer">{row.sourceTitle || "Source schedule"} ↗</a>}{row.effectiveDateSourceUrl && <a href={row.effectiveDateSourceUrl} target="_blank" rel="noreferrer">{row.effectiveDateSourceTitle || "Effective-date source"} ↗</a>}
      </div>
    </div>
  </article>);
  return <MinistryTranslationBoundary language={language}><section className="mf-detail" aria-labelledby="ministry-fee-title">
    <header className="mf-detail-heading"><span className="mf-summary-label">SERVICE FEES</span><h3 id="ministry-fee-title">Fees and charges</h3></header>
    {sections.current.length > 0 && <div className="mf-section"><h4>Current rates</h4><div className="mf-rows">{renderRows(sections.current)}</div></div>}
    {sections.upcoming.length > 0 && <div className="mf-section mf-upcoming"><h4>Upcoming rates</h4><div className="mf-rows">{renderRows(sections.upcoming)}</div></div>}
  </section></MinistryTranslationBoundary>;
}
