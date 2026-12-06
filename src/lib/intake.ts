import type { FormEvent } from "react";

/**
 * Public intake client.
 *
 * The site never holds a service key. It calls the CRM's SECURITY DEFINER RPC
 * with the publishable key, exactly like the CRM's own lead form. The function
 * owns validation, the honeypot, the quiet period and the hourly ceiling.
 */

const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL || "https://gfaholjqdggurxiihtak.supabase.co"
).replace(/\/$/, "");

const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_fdux_zXF4BrDbNXnltx9EQ_1dS8-Omm";

export interface IntakeInput {
  name?: string | null;
  email: string;
  phone?: string | null;
  company?: string | null;
  website?: string | null;
  message?: string | null;
  source?: string | null;
  pageUrl?: string | null;
  honeypot?: string | null;
  idempotencyKey?: string | null;
}

export interface IntakeResult {
  ok: boolean;
  status: string;
  message?: string;
  contact_id?: string | null;
  intake_id?: string | null;
  suppressed?: boolean;
}

export function newIdempotencyKey(): string {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function submitIntake(input: IntakeInput): Promise<IntakeResult> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_lead_intake`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify({
      p_name: input.name ?? null,
      p_email: input.email,
      p_phone: input.phone ?? null,
      p_company: input.company ?? null,
      p_website: input.website ?? null,
      p_message: input.message ?? null,
      p_source: input.source ?? null,
      p_page_url: input.pageUrl ?? null,
      p_honeypot: input.honeypot ?? null,
      p_idempotency_key: input.idempotencyKey ?? null,
      p_user_agent: typeof navigator === "undefined" ? null : navigator.userAgent,
    }),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(text || `intake_http_${res.status}`);
  }
  try {
    return JSON.parse(text) as IntakeResult;
  } catch {
    return { ok: false, status: "invalid", message: "Unexpected response." };
  }
}

export function preventDefault(handler: () => void) {
  return (event: FormEvent) => {
    event.preventDefault();
    handler();
  };
}
