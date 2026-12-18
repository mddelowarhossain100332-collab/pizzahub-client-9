"use client";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, StatusBadge, Table, fmt } from "@/components/ui";

export default function VendorOrders() {
  const { data, loading, error, reload } = useFetch(() => api("/vendor/orders"));
  const act = async (id, status) => { try { await api(`/vendor/orders/${id}`, { method: "PATCH", body: { status } }); toast.success(`Order ${status}`); reload(); } catch (e) { toast.error(e.message); reload(); } };
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>Customer Orders</PageTitle>
      {data.length === 0 ? <Empty text="No orders yet." /> : (
        <Table heads={["Customer", "Item", "Delivery date", "Address", "Message", "Status", "Actions"]}>
          {data.map((o) => (
            <tr key={o._id}>
              <td className="px-4 py-3">{o.customer?.name}<br /><span className="text-xs text-stone-500">{o.customer?.email}</span></td>
              <td className="px-4">{o.item?.itemName}</td><td className="px-4">{fmt(o.deliveryDate)}</td>
              <td className="px-4">{o.deliveryAddress}</td><td className="max-w-48 px-4">{o.message || "-"}</td>
              <td className="px-4"><StatusBadge status={o.status} /></td>
              <td className="space-x-2 px-4">{o.status === "pending" && <><button className="rounded bg-green-600 px-3 py-1 text-white" onClick={() => act(o._id, "accepted")}>Accept</button><button className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => act(o._id, "rejected")}>Reject</button></>}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
