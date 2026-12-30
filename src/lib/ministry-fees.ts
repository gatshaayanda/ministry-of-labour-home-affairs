export type MinistryFeeKind = "fixed" | "free" | "varies" | "market";

export type MinistryFeeRecord = {
  id: string;
  label: string;
  kind: MinistryFeeKind;
  amount?: number;
  details?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  sourceTitle: string;
  sourceUrl: string;
  effectiveDateSourceTitle?: string;
  effectiveDateSourceUrl?: string;
  verifiedAt: string;
};

export type MinistryFeeScheduleSections = {
  current: MinistryFeeRecord[];
  upcoming: MinistryFeeRecord[];
};

export function resolveMinistryFeeSchedule(
  schedule: MinistryFeeRecord[] | undefined,
  today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Gaborone" }).format(new Date()),
): MinistryFeeScheduleSections {
  const rows = Array.isArray(schedule) ? schedule.filter(row => row && row.label && row.kind) : [];
  const current = rows.filter(row => (!row.effectiveFrom || row.effectiveFrom <= today) && (!row.effectiveTo || row.effectiveTo >= today));
  const upcoming = rows.filter(row => !!row.effectiveFrom && row.effectiveFrom > today).sort((a, b) => a.effectiveFrom!.localeCompare(b.effectiveFrom!));
  return { current, upcoming };
}

export function formatMinistryFee(record: MinistryFeeRecord): string {
  if (record.kind === "free") return "No fee";
  if (record.kind === "varies") return "Varies";
  if (record.kind === "market") return "Market rate";
  return typeof record.amount === "number" && Number.isFinite(record.amount)
    ? new Intl.NumberFormat("en-BW", { style: "currency", currency: "BWP", maximumFractionDigits: 2 }).format(record.amount)
    : "Fee";
}

export function summarizeMinistryFees(schedule: MinistryFeeRecord[] | undefined, today?: string): string {
  const { current, upcoming } = resolveMinistryFeeSchedule(schedule, today);
  if (current.length === 1) return formatMinistryFee(current[0]);
  if (current.length > 1 && current.every(row => row.kind === "free")) return "No fee";
  if (current.length > 1 && current.every(row => row.kind === "varies")) return "Varies";
  if (current.length > 1) {
    const amounts = [...new Set(current.filter(row => row.kind === "fixed" && typeof row.amount === "number" && Number.isFinite(row.amount)).map(row => row.amount as number))].sort((a, b) => a - b);
    const otherRates = [...new Set(current.filter(row => row.kind !== "fixed" || typeof row.amount !== "number" || !Number.isFinite(row.amount)).map(formatMinistryFee))];
    const formatted = (amount: number) => new Intl.NumberFormat("en-BW", { style: "currency", currency: "BWP", maximumFractionDigits: 2 }).format(amount);
    const visibleRates = amounts.length <= 4
      ? amounts.map(formatted)
      : [`${formatted(amounts[0])}–${formatted(amounts[amounts.length - 1])}`];
    const rates = [...visibleRates, ...otherRates];
    return rates.length ? rates.join(" · ") : "Fee details";
  }
  return upcoming.length ? `Changes ${upcoming[0].effectiveFrom}` : "";
}
