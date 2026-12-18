"use client";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function MyMenu() {
  const { data, loading, error, reload } = useFetch(() => api("/vendor/menu"));
  const run = async (fn, msg) => { try { await fn(); toast.success(msg); reload(); } catch (e) { toast.error(e.message); } };
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>My Menu Items</PageTitle>
      {data.length === 0 ? <Empty text="You have not added any items yet." /> : (
        <Table heads={["Item", "Category", "Price", "Status", "Actions"]}>
          {data.map((i) => (
            <tr key={i._id}>
              <td className="flex items-center gap-3 px-4 py-3"><img src={i.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />{i.itemName}</td>
              <td className="px-4">{i.category}</td><td className="px-4">৳{i.price}</td><td className="px-4"><StatusBadge status={i.status} /></td>
              <td className="space-x-2 px-4">
                {i.status === "approved" && <Link href={`/menu/${i._id}`} className="text-brand underline">View</Link>}
                <Link href={`/dashboard/vendor/menu/${i._id}/edit`} className="text-brand underline">Edit</Link>
                {["approved", "inactive"].includes(i.status) && <button className="text-brand underline" onClick={() => run(() => api(`/vendor/menu/${i._id}`, { method: "PATCH", body: { status: i.status === "approved" ? "inactive" : "approved" } }), "Availability updated")}>{i.status === "approved" ? "Make unavailable" : "Make available"}</button>}
                <button className="text-red-600 underline" onClick={() => confirm("Delete this item?") && run(() => api(`/vendor/menu/${i._id}`, { method: "DELETE" }), "Item deleted")}>Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
