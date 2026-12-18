"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/auth-client";

// Premium is activated by the Stripe webhook; this page only waits for and shows the confirmation.
export default function PaymentSuccess() {
  const id = useSearchParams().get("session_id");
  const [ok, setOk] = useState(false);
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (ok || tries > 8 || !id) return;
    const t = setTimeout(async () => {
      try { const r = await api(`/payments/status?session_id=${id}`); if (r.confirmed) setOk(true); else setTries(tries + 1); } catch { setTries(tries + 1); }
    }, tries ? 2000 : 300);
    return () => clearTimeout(t);
  }, [ok, tries, id]);
  return (
    <div className="container-x py-24 text-center">
      <p className="text-6xl">{ok ? "🎉" : "⏳"}</p>
      <h1 className="section-title mt-4">{ok ? "Payment successful!" : tries > 8 ? "Payment received, confirmation pending" : "Confirming your payment..."}</h1>
      <p className="section-sub">{ok ? "Your vendor account is now Premium." : "Premium activates as soon as Stripe confirms. Refresh the subscription page in a moment."}</p>
      <Link href="/dashboard/vendor/subscription" className="btn-primary mt-6">Go to Subscription</Link>
    </div>
  );
}
