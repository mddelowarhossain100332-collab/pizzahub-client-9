"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, PageTitle, StatCard, StatsChart } from "@/components/ui";

export default function VendorOverview() {
  const { data: s, loading, error, reload } = useFetch(() => api("/vendor/stats"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>Vendor Overview</PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total menu items" value={s.totalItems} /><StatCard label="Active items" value={s.activeItems} />
        <StatCard label="Pending orders" value={s.pendingOrders} /><StatCard label="Accepted orders" value={s.acceptedOrders} />
        <StatCard label="Plan" value={s.plan === "premium" ? "Premium" : "Free"} />
      </div>
      <StatsChart data={[{ name: "Items", value: s.totalItems }, { name: "Active", value: s.activeItems }, { name: "Pending", value: s.pendingOrders }, { name: "Accepted", value: s.acceptedOrders }]} />
    </>
  );
}
