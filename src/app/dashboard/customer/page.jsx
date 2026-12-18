"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, PageTitle, StatCard, StatsChart } from "@/components/ui";

export default function CustomerOverview() {
  const { data: s, loading, error, reload } = useFetch(() => api("/orders/stats"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>My Overview</PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total orders" value={s.total} /><StatCard label="Pending" value={s.pending} /><StatCard label="Accepted" value={s.accepted} /><StatCard label="Rejected" value={s.rejected} />
      </div>
      <StatsChart data={[{ name: "Total", value: s.total }, { name: "Pending", value: s.pending }, { name: "Accepted", value: s.accepted }, { name: "Rejected", value: s.rejected }]} />
    </>
  );
}
