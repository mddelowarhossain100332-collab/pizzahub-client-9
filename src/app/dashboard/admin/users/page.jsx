"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, PageTitle, Table } from "@/components/ui";

export default function ManageUsers() {
  const [q, setQ] = useState(""); const [role, setRole] = useState("");
  const qs = new URLSearchParams({ ...(q && { q }), ...(role && { role }) }).toString();
  const { data, loading, error, reload } = useFetch(() => api(`/admin/users?${qs}`), [qs]);
  async function toggle(u) {
    try { await api(`/admin/users/${u._id}/block`, { method: "PATCH", body: { isBlocked: !u.isBlocked } }); toast.success(u.isBlocked ? "User unblocked" : "User blocked"); reload(); } catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <PageTitle>Manage Users</PageTitle>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 md:max-w-xl">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email..." className="input" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="input"><option value="">All roles</option><option value="vendor">Vendor</option><option value="customer">Customer</option><option value="admin">Admin</option></select>
      </div>
      {loading ? <Loader /> : error ? <ErrorBox message={error} retry={reload} /> : data.length === 0 ? <Empty text="No users found." /> : (
        <Table heads={["User", "Email", "Role", "Plan", "Status", "Action"]}>
          {data.map((u) => (
            <tr key={u._id}>
              <td className="flex items-center gap-2 px-4 py-3"><img src={u.image || `https://api.dicebear.com/9.x/initials/svg?seed=${u.name}`} alt="" className="h-8 w-8 rounded-full" />{u.name}</td>
              <td className="px-4">{u.email}</td><td className="px-4 capitalize">{u.role}</td><td className="px-4 capitalize">{u.role === "vendor" ? u.subscriptionPlan || "free" : "-"}</td>
              <td className="px-4">{u.isBlocked ? <span className="font-bold text-red-600">Blocked</span> : "Active"}</td>
              <td className="px-4">{u.role !== "admin" && <button onClick={() => toggle(u)} className={`rounded px-3 py-1 text-white ${u.isBlocked ? "bg-green-600" : "bg-red-600"}`}>{u.isBlocked ? "Unblock" : "Block"}</button>}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
