"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/constants";
import { PageTitle } from "./ui";

export default function ProfileForm() {
  const { data } = authClient.useSession();
  const user = data?.user;
  const [busy, setBusy] = useState(false);
  async function save(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const body = { name: fd.get("name"), businessName: fd.get("businessName") || undefined };
      const file = fd.get("file");
      if (file?.size) body.image = await uploadImage(file);
      await api("/profile", { method: "PATCH", body });
      toast.success("Profile updated");
      setTimeout(() => window.location.reload(), 700);
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  return (
    <div className="max-w-lg">
      <PageTitle>Profile Settings</PageTitle>
      <form onSubmit={save} className="space-y-4 rounded-2xl border border-orange-100 bg-white p-6">
        <img src={user?.image || `https://api.dicebear.com/9.x/initials/svg?seed=${user?.name}`} alt="" className="h-20 w-20 rounded-full object-cover" />
        <label className="block text-sm font-semibold">Name<input name="name" required defaultValue={user?.name} key={user?.name} className="input mt-1" /></label>
        <label className="block text-sm font-semibold">Email<input value={user?.email || ""} disabled className="input mt-1 opacity-60" /></label>
        {user?.role === "vendor" && <label className="block text-sm font-semibold">Restaurant name<input name="businessName" defaultValue={user?.businessName} key={user?.businessName} className="input mt-1" /></label>}
        <label className="block text-sm font-semibold">Profile image (optional)<input name="file" type="file" accept="image/*" className="input mt-1" /></label>
        <button disabled={busy} className="btn-primary">{busy ? "Saving..." : "Save changes"}</button>
      </form>
    </div>
  );
}
