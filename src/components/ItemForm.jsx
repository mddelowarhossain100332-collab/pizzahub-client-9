"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { CATEGORIES, uploadImage } from "@/lib/constants";
import { PageTitle } from "./ui";

export default function ItemForm({ item }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const files = fd.getAll("files").filter((f) => f.size);
    if (!item && !files.length) return toast.error("Please upload at least one image");
    setBusy(true);
    try {
      let images = item?.images || [];
      if (files.length) images = await Promise.all(files.map(uploadImage));
      const body = { itemName: fd.get("itemName"), category: fd.get("category"), description: fd.get("description"), price: fd.get("price"), location: fd.get("location"), images };
      if (item) await api(`/vendor/menu/${item._id}`, { method: "PATCH", body });
      else await api("/vendor/menu", { method: "POST", body });
      toast.success(item ? "Item updated" : "Item submitted for admin approval");
      router.push("/dashboard/vendor/menu");
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  return (
    <div className="max-w-2xl">
      <PageTitle>{item ? "Update Menu Item" : "Add Menu Item"}</PageTitle>
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-orange-100 bg-white p-6">
        <input name="itemName" required placeholder="Item name" defaultValue={item?.itemName} className="input" />
        <select name="category" required defaultValue={item?.category || ""} className="input"><option value="" disabled>Select category</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <textarea name="description" required rows={4} placeholder="Description" defaultValue={item?.description} className="input" />
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="price" type="number" min="1" step="any" required placeholder="Price (৳)" defaultValue={item?.price} className="input" />
          <input name="location" required placeholder="Location (area / city)" defaultValue={item?.location} className="input" />
        </div>
        <label className="block text-sm font-semibold">Item images {item ? "(leave empty to keep current)" : "(required)"}<input name="files" type="file" accept="image/*" multiple className="input mt-1" /></label>
        <button disabled={busy} className="btn-primary">{busy ? "Saving..." : item ? "Update Item" : "Add Item"}</button>
      </form>
    </div>
  );
}
