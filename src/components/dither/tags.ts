import { ALBUMS } from "@/lib/photos";

// File-name tags shown above each window.
export const FILE_TAGS: Record<string, string> = {
  vestige: "VESTIGE.GO",
  "oeb-rate-case-agent": "RATE_CASE.PDF",
  "script-assignment": "LEASES.SQL",
  "interrupt-lab": "MACHINE.TS",
  "llm-engine": "ENGINE.CU",
  roam: "ROAM.PY",
  "dothraki-asr": "DOTHRAKI.IPYNB",
  "flame-forecaster": "FLAME.PY",
};

export function albumTag(slug: string) {
  return `${slug.toUpperCase().replace(/-/g, "_")}.RAW`;
}

export function cover(slug: string) {
  return ALBUMS.find((a) => a.slug === slug)?.photos[0].thumb ?? "";
}

export function anchor(name: string) {
  return name.toLowerCase().replace(/\W+/g, "-");
}

// Ratings are stored as half-stars, 1–10.
export const stars = (half: number) => "★".repeat(half >> 1) + (half & 1 ? "½" : "");
