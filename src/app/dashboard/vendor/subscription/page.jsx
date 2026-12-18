"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, PageTitle } from "@/components/ui";

const PLANS = [
  { id: "free", name: "Free", price: "৳0", perks: ["Max 3 active menu items", "Basic vendor dashboard", "Order management"] },
  { id: "premium", name: "Premium", price: "Monthly", perks: ["Unlimited active items", "Premium vendor badge", "Featured placement on homepage", "All Free features"] },
];

export default function Subscription() {
  const { data, loading } = useFetch(() => api("/vendor/stats"));
  const [busy, setBusy] = useState(false);
  async function upgrade() {
    setBusy(true);
    try { const { url } = await api("/payments/checkout", { method: "POST" }); window.location.href = url; }
    catch (e) { toast.error(e.message); setBusy(false); }
  }
  if (loading) return <Loader />;
  return (
    <>
      <PageTitle>Subscription</PageTitle>
      <div className="grid max-w-3xl gap-6 md:grid-cols-2">
        {PLANS.map((p) => (
          <div key={p.id} className={`rounded-2xl border-2 bg-white p-6 ${data.plan === p.id ? "border-brand" : "border-orange-100"}`}>
            <h3 className="text-xl font-extrabold">{p.name} {data.plan === p.id && <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-xs text-white">Current</span>}</h3>
            <p className="my-2 text-2xl font-extrabold text-brand">{p.price}</p>
            <ul className="space-y-1 text-sm text-stone-600">{p.perks.map((x) => <li key={x}>✓ {x}</li>)}</ul>
            {p.id === "premium" && data.plan !== "premium" && <button onClick={upgrade} disabled={busy} className="btn-primary mt-5 w-full">{busy ? "Redirecting to Stripe..." : "Upgrade to Premium"}</button>}
          </div>
        ))}
      </div>
    </>
  );
}
