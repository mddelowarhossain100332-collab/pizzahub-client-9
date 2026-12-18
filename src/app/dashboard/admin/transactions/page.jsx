"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, StatusBadge, Table, fmt } from "@/components/ui";

export default function Transactions() {
  const { data, loading, error, reload } = useFetch(() => api("/admin/transactions"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>Transactions</PageTitle>
      {data.length === 0 ? <Empty text="No transactions yet." /> : (
        <Table heads={["Vendor", "Plan", "Amount", "Status", "Date"]}>
          {data.map((t) => (
            <tr key={t._id}><td className="px-4 py-3">{t.vendor?.name}<br /><span className="text-xs text-stone-500">{t.vendor?.email}</span></td><td className="px-4 capitalize">{t.plan}</td>
              <td className="px-4">{t.amount} {t.currency?.toUpperCase()}</td><td className="px-4"><StatusBadge status={t.status} /></td><td className="px-4">{fmt(t.createdAt)}</td></tr>
          ))}
        </Table>
      )}
    </>
  );
}
