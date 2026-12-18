"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function ManageMenu() {
  const [q, setQ] = useState(""); const [status, setStatus] = useState("");
  const qs = new URLSearchParams({ ...(q && { q }), ...(status && { status }) }).toString();
  const { data, loading, error, reload } = useFetch(() => api(`/admin/menu?${qs}`), [qs]);
  const run = async (fn, msg) => { try { await fn(); toast.success(msg); reload(); } catch (e) { toast.error(e.message); } };
  const setSt = (id, s) => run(() => api(`/admin/menu/${id}/status`, { method: "PATCH", body: { status: s } }), `Item ${s}`);
  return (
    <>
      <PageTitle>Manage Menu Items</PageTitle>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 md:max-w-xl">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search items..." className="input" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input"><option value="">All statuses</option>{["pending", "approved", "rejected", "inactive"].map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {loading ? <Loader /> : error ? <ErrorBox message={error} retry={reload} /> : data.length === 0 ? <Empty text="No items found." /> : (
        <Table heads={["Item", "Vendor", "Category", "Price", "Status", "Actions"]}>
          {data.map((i) => (
            <tr key={i._id}>
              <td className="flex items-center gap-3 px-4 py-3"><img src={i.images?.[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />{i.itemName}</td>
              <td className="px-4">{i.vendor?.name}</td><td className="px-4">{i.category}</td><td className="px-4">৳{i.price}</td><td className="px-4"><StatusBadge status={i.status} /></td>
              <td className="space-x-2 px-4">
                {i.status === "pending" && <><button className="rounded bg-green-600 px-3 py-1 text-white" onClick={() => setSt(i._id, "approved")}>Approve</button><button className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => setSt(i._id, "rejected")}>Reject</button></>}
                {["approved", "inactive"].includes(i.status) && <button className="text-brand underline" onClick={() => setSt(i._id, i.status === "approved" ? "inactive" : "approved")}>{i.status === "approved" ? "Deactivate" : "Activate"}</button>}
                <button className="text-red-600 underline" onClick={() => confirm("Delete this item?") && run(() => api(`/admin/menu/${i._id}`, { method: "DELETE" }), "Item deleted")}>Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
