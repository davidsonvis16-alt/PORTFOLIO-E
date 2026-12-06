/* Server-side Supabase access with the service role key (bypasses RLS, so
   it lives only in Vercel's environment variables, never in the browser).
   Needs VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. */

const base = () => process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY;
export const dbReady = () => Boolean(base() && key());

async function call(path, { method = "GET", body } = {}) {
  const r = await fetch(`${base()}${path}`, {
    method,
    headers: { apikey: key(), Authorization: `Bearer ${key()}`, "Content-Type": "application/json", Prefer: "return=representation" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`Supabase ${r.status} ${path}: ${await r.text()}`);
  return r.status === 204 ? null : r.json();
}

export const select = (table, query) => call(`/rest/v1/${table}?${query}`);
export const update = (table, query, body) => call(`/rest/v1/${table}?${query}`, { method: "PATCH", body });

/* Email and name for a client: auth user + profile. */
export async function client(id) {
  const [user, profiles] = await Promise.all([call(`/auth/v1/admin/users/${id}`), select("profiles", `id=eq.${id}&select=full_name,business`)]);
  const p = profiles?.[0] || {};
  return { email: user?.email, name: p.full_name || user?.user_metadata?.full_name || "", business: p.business || "" };
}
