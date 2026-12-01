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
    accent (the last word only for 1–2 word titles; a one-word title is all
    accent). The accent never starts on a joining word: it reaches back to
    the word before ("AI on Media and Literacy" accents "Media and
    Literacy"), or, when that would swallow the whole title, skips forward
    instead ("Tech for the Community" accents "Community"). */
export function splitAccent(title: string, count = 2): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return ["", words.join(" ")];
  const isJoining = (index: number) =>
    JOINING_WORDS.has(words[index].toLowerCase());
  const first = Math.max(1, words.length - (words.length <= 2 ? 1 : count));
  let start = first;
  while (start > 1 && isJoining(start)) start--;
  if (isJoining(start)) {
    start = first;
    while (start < words.length - 1 && isJoining(start)) start++;
  }
  return [words.slice(0, start).join(" "), words.slice(start).join(" ")];
}
