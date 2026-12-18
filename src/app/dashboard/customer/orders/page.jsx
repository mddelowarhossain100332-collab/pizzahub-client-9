"use client";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, StatusBadge, Timeline, fmt } from "@/components/ui";

export default function MyOrders() {
  const { data, loading, error, reload } = useFetch(() => api("/orders/mine"));
  async function cancel(id) {
    if (!confirm("Cancel this order?")) return;
    try { await api(`/orders/${id}/cancel`, { method: "PATCH" }); toast.success("Order cancelled"); } catch (e) { toast.error(e.message); }
    reload();
  }
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>My Orders</PageTitle>
      {data.length === 0 ? <Empty text="You have not placed any orders yet." /> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {data.map((o) => (
            <div key={o._id} className="flex gap-4 rounded-2xl border border-orange-100 bg-white p-4">
              <img src={o.item?.images?.[0]} alt="" className="h-28 w-28 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1 space-y-1 text-sm">
                <div className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold">{o.item?.itemName}</h3><StatusBadge status={o.status} /></div>
                <p>Vendor: {o.vendor?.name}</p><p>Delivery: {fmt(o.deliveryDate)} · {o.deliveryAddress}</p><p className="text-stone-500">Requested on {fmt(o.createdAt)}</p>
                <Timeline status={o.status} />
                {o.status === "pending" && <button onClick={() => cancel(o._id)} className="mt-1 rounded bg-red-600 px-3 py-1 text-white">Cancel order</button>}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
