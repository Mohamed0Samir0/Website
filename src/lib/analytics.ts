import { rpc } from "./supabase";

/**
 * First-party page views.
 *
 * No cookie banner, no third party, no IP. One row per session per path per
 * 20 seconds (the RPC de-duplicates), written to the same Postgres that holds
 * the CRM — so "how many people read the offer" and "how many filled the form"
 * finally live in one place.
 */

const SESSION_KEY = "mh_sid";

function sessionId(): string | null {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

function device(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function sourceFromUrl(search: string): string | null {
  const params = new URLSearchParams(search);
  const source = params.get("utm_source") || params.get("ref");
  return source ? source.slice(0, 80) : null;
}

export function trackPageView(path: string) {
  // Fire and forget: analytics must never break a page.
  const clean = path.replace(/\/+$/, "") || "/";
  try {
    void rpc("log_page_view", {
      p_path: clean,
      p_referrer: document.referrer || null,
      p_source: sourceFromUrl(window.location.search),
      p_session: sessionId(),
      p_device: device(),
    }).catch(() => {});
  } catch {
    /* noop */
  }
}
