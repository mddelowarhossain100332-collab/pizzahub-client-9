"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, PageTitle, StatCard, StatsChart } from "@/components/ui";

export default function AdminOverview() {
  const { data: s, loading, error, reload } = useFetch(() => api("/admin/stats"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  const cards = [["Total users", s.users], ["Vendors", s.vendors], ["Customers", s.customers], ["Menu items", s.items], ["Pending items", s.pendingItems], ["Transactions", s.transactions]];
  return (
    <>
      <PageTitle>Admin Overview</PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards.map(([l, v]) => <StatCard key={l} label={l} value={v} />)}</div>
      <StatsChart data={cards.map(([name, value]) => ({ name, value }))} />
    </>
  );
}
