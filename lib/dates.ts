const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Whole years between an ISO date and now. */
export function yearsSince(iso: string, now = new Date()) {
  const d = new Date(iso);
  let y = now.getUTCFullYear() - d.getUTCFullYear();
  if (now.getUTCMonth() < d.getUTCMonth() || (now.getUTCMonth() === d.getUTCMonth() && now.getUTCDate() < d.getUTCDate())) y--;
  return y;
}
/** "2024-10" → "Oct 2024" */
export const monthLabel = (ym: string | null) => (ym ? `${M[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}` : "Present");
/** Months since year 0, so spans can be placed on a line. */
export const monthIndex = (ym: string) => +ym.slice(0, 4) * 12 + (+ym.slice(5, 7) - 1);
export const longDate = (iso: string) => `${+iso.slice(8, 10)} ${M[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
