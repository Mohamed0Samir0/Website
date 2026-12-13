/**
 * The site's only Supabase surface.
 *
 * Publishable key in the browser is fine: everything it can reach is either a
 * SECURITY DEFINER RPC with its own validation, or nothing at all. No table is
 * readable with this key.
 */

const rawUrl = import.meta.env.VITE_SUPABASE_URL || "https://gfaholjqdggurxiihtak.supabase.co";

export const SUPABASE_URL = rawUrl.replace(/\/$/, "");

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_fdux_zXF4BrDbNXnltx9EQ_1dS8-Omm";

export const authHeaders = {
  "Content-Type": "application/json",
  apikey: SUPABASE_PUBLISHABLE_KEY,
  Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
};

export async function rpc<T>(name: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(text || `rpc_${name}_${res.status}`);
  return (text ? JSON.parse(text) : null) as T;
}
