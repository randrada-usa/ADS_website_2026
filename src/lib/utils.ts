import type { Activity } from "./types";
export const activityHref = (item: Activity) =>
  `/${item.kind === "event" ? "events" : "initiatives"}/${item.slug}`;
export function isUpcoming(item: Activity, now: number) {
  return Boolean(
    item.date && new Date(item.endDate || item.date).getTime() >= now,
  );
}
export function formatDate(date?: string) {
  return date
    ? new Intl.DateTimeFormat("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "Asia/Manila",
      }).format(new Date(date))
    : "Date to be announced";
}
export function safeUrl(url?: string) {
  if (!url) return undefined;
  try {
    const value = new URL(url);
    return ["https:", "http:"].includes(value.protocol)
      ? value.href
      : undefined;
  } catch {
    return undefined;
  }
}
export function safeEmail(email?: string) {
  return email && /^[^\s@?&#%]+@[^\s@?&#%]+\.[^\s@?&#%]+$/.test(email)
    ? email
    : undefined;
}

// Words that only join phrases; an accent should never start on one.
const JOINING_WORDS = new Set([
  "and", "or", "of", "the", "for", "on", "in", "to", "a", "an", "with", "&",
]);

/** Splits a title into [lead, accent]: the last `count` words carry the
    accent (the last word only for 1–2 word titles), extended backwards so it
    never starts on a joining word ("AI on Media and Literacy" accents
    "Media and Literacy", not "and Literacy"). */
export function splitAccent(title: string, count = 2): [string, string] {
  const words = title.trim().split(/\s+/);
  let start = Math.max(1, words.length - (words.length <= 2 ? 1 : count));
  while (start > 1 && JOINING_WORDS.has(words[start].toLowerCase())) start--;
  return [words.slice(0, start).join(" "), words.slice(start).join(" ")];
}
