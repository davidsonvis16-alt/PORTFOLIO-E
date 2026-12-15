import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { Online } from "@/components/Online";
import { Shell } from "@/components/Shell";
import { requireRole } from "@/lib/auth";
import { shortWhen } from "@/lib/format";
import { supabaseServer } from "@/lib/supabase/server";
import { InviteForm, PromoForm, ReassignForm } from "./AdminForms";

export const metadata: Metadata = { title: "Clients" };

export default async function Admin() {
  const me = await requireRole("admin");
  const supabase = await supabaseServer();

  const [{ data: clients }, { data: profiles }] = await Promise.all([
    supabase.from("clients").select("profile_id, assigned_dev_id, company_name, created_at").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id, full_name, avatar_url, role, last_seen_at"),
  ]);
  const byId = new Map((profiles ?? []).map((p) => [p.id, p]));
  const devs = (profiles ?? [])
    .filter((p) => p.role === "developer")
    .map((p) => ({ id: p.id, name: p.full_name ?? "Developer", avatar_url: p.avatar_url, last_seen_at: p.last_seen_at, count: (clients ?? []).filter((c) => c.assigned_dev_id === p.id).length }))
    .sort((a, b) => a.count - b.count);
  const unassigned = (clients ?? []).filter((c) => !c.assigned_dev_id).length;

  return (
    <Shell me={me}>
      <Online id={me.id} />
      <h1 className="font-display text-[40px] leading-none font-black tracking-[-0.045em] sm:text-[56px]">
        Clients<span className="text-pink">.</span>
      </h1>
      <p className="mt-3 text-[15px] text-sub">
        {clients?.length ?? 0} clients · {devs.length} developers{unassigned ? ` · ${unassigned} unassigned` : ""}
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="clients-title">
          <h2 id="clients-title" className="sr-only">
            All clients
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-t-2 border-ink text-left">
              <thead>
                <tr className="text-[12px] tracking-[0.1em] text-sub uppercase">
                  <th className="py-3 pr-4 font-semibold">Client</th>
                  <th className="py-3 pr-4 font-semibold">Joined</th>
                  <th className="py-3 font-semibold">Developer</th>
                </tr>
              </thead>
              <tbody>
                {(clients ?? []).map((c) => {
                  const p = byId.get(c.profile_id);
                  return (
                    <tr key={c.profile_id} className="border-t border-line align-middle">
                      <td className="py-3 pr-4">
                        <Link href={`/inbox?c=${c.profile_id}`} className="flex items-center gap-3 hover:text-pink">
                          <Avatar name={p?.full_name ?? null} url={p?.avatar_url ?? null} size={36} />
                          <span className="min-w-0">
                            <span className="block truncate text-[14.5px] font-bold">{c.company_name || "—"}</span>
                            <span className="block truncate text-[12.5px] text-sub">{p?.full_name}</span>
                          </span>
                        </Link>
                      </td>
                      <td className="py-3 pr-4 font-mono text-[12px] text-sub">{shortWhen(c.created_at)}</td>
                      <td className="py-3">
                        <ReassignForm clientId={c.profile_id} current={c.assigned_dev_id} devs={devs.map(({ id, name, count }) => ({ id, name, count }))} />
                      </td>
                    </tr>
                  );
                })}
                {!clients?.length && (
                  <tr>
                    <td colSpan={3} className="py-8 text-[14px] text-sub">
                      No clients yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <section className="mt-14 border-t-2 border-ink pt-4" aria-labelledby="promo-title">
            <h2 id="promo-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
              Email your clients
            </h2>
            <p className="mt-2 max-w-prose text-[14px] text-sub">Offers and news go by email in the Tessy letter. Chat stays in the portal. Reminders, invoices and receipts send on their own.</p>
            <div className="mt-6 max-w-[640px]">
              <PromoForm />
            </div>
          </section>
        </section>

        <aside className="space-y-12">
          <section className="border-t-2 border-ink pt-4" aria-labelledby="devs-title">
            <h2 id="devs-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
              Developers
            </h2>
            <ul className="mt-3 divide-y divide-line">
              {devs.map((d) => (
                <li key={d.id} className="flex items-center gap-3 py-3">
                  <Avatar name={d.name} url={d.avatar_url} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14.5px] font-bold">{d.name}</span>
                    <span className="block text-[12px] text-sub">{d.last_seen_at ? `Seen ${shortWhen(d.last_seen_at)}` : "Not signed in yet"}</span>
                  </span>
                  <span className="font-display text-[26px] font-black tracking-[-0.04em]" aria-label={`${d.count} clients`}>
                    {d.count}
                  </span>
                </li>
              ))}
              {!devs.length && <li className="py-3 text-[14px] text-sub">No developers yet. Invite one below.</li>}
            </ul>
          </section>

          <section className="border-t-2 border-ink pt-4" aria-labelledby="invite-title">
            <h2 id="invite-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
              Invite a developer
            </h2>
            <div className="mt-5">
              <InviteForm />
            </div>
          </section>
        </aside>
      </div>
    </Shell>
  );
}
