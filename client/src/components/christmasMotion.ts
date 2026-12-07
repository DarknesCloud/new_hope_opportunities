// Seasonal motion defaults to visible, with gentler motion for OS accessibility preferences.
// Visitors can explicitly pause or enable the two continuous decorative effects.
export const CHRISTMAS_MOTION_EVENT = "hope-christmas-motion-change";
const KEY = "hope-christmas-continuous-motion-v1";
export type ChristmasMotion = "on" | "gentle" | "off";

export function getChristmasMotion(): ChristmasMotion {
  if (typeof window === "undefined") return "on";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "on" || saved === "off") return saved;
  } catch { /* Storage is optional. */ }
  const query = new URLSearchParams(window.location.search).get("christmasMotion");
  if (query === "on" || query === "off") return query;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "gentle" : "on";
}

let temporaryPreference: "on" | "off" | null = null;
export function currentChristmasMotion(): ChristmasMotion {
  return temporaryPreference ?? getChristmasMotion();
}
export function setChristmasMotion(value: "on" | "off") {
  temporaryPreference = value;
  try { window.localStorage.setItem(KEY, value); } catch { /* Still works for this visit. */ }
  window.dispatchEvent(new Event(CHRISTMAS_MOTION_EVENT));
}
