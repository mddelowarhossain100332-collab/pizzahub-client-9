"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { MapPin, Store } from "lucide-react";
import { api, authClient } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox } from "@/components/ui";

export default function ItemDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const { data: item, loading, error } = useFetch(() => api(`/menu/${id}`, { auth: false }), [id]);
  const [img, setImg] = useState(0);
  const [form, setForm] = useState(false);
  const [busy, setBusy] = useState(false);

  if (loading) return <Loader />;
  if (error) return <div className="container-x py-16"><ErrorBox message={error === "Route not found" ? "Item not found" : error} /></div>;

  const own = user && String(item.vendorId) === String(user.id);
  async function order(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      await api("/orders", { method: "POST", body: { itemId: item._id, ...f } });
      toast.success("Order placed! The restaurant will review it.");
      router.push("/dashboard/customer/orders");
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  return (
    <div className="container-x grid gap-10 py-12 md:grid-cols-2">
      <div>
        <img src={item.images[img]} alt={item.itemName} className="h-96 w-full rounded-2xl object-cover" />
        <div className="mt-3 flex gap-2">{item.images.map((src, i) => <img key={src} src={src} alt="" onClick={() => setImg(i)} className={`h-20 w-20 cursor-pointer rounded-lg object-cover ${i === img ? "ring-2 ring-brand" : ""}`} />)}</div>
      </div>
      <div className="space-y-4">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-brand">{item.category}</span>
        <h1 className="text-4xl font-extrabold">{item.itemName}</h1>
        <p className="text-3xl font-extrabold text-brand">৳{item.price}</p>
        <p className="text-stone-600">{item.description}</p>
        <p className="flex items-center gap-2 text-stone-600"><MapPin size={18} /> {item.location}</p>
        <p className="flex items-center gap-2 text-stone-600"><Store size={18} /> {item.vendor?.name}{item.vendor?.premium && <span className="rounded bg-accent px-1.5 text-xs font-bold text-white">Premium</span>}</p>
        {user?.role === "admin" ? <p className="rounded-lg bg-stone-100 p-3 text-sm">Admins cannot place customer orders.</p>
          : own ? <p className="rounded-lg bg-stone-100 p-3 text-sm">You cannot order your own item.</p>
          : !form ? <button className="btn-primary" onClick={() => setForm(true)}>Order Now</button>
          : (
            <form onSubmit={order} className="space-y-3 rounded-2xl border border-orange-100 bg-white p-5">
              <label className="block text-sm font-semibold">Delivery date<input name="deliveryDate" type="date" required min={new Date().toISOString().slice(0, 10)} className="input mt-1" /></label>
              <label className="block text-sm font-semibold">Delivery address<input name="deliveryAddress" required className="input mt-1" /></label>
              <label className="block text-sm font-semibold">Special instructions<textarea name="message" rows={3} className="input mt-1" /></label>
              <button disabled={busy} className="btn-primary w-full">{busy ? "Placing order..." : "Confirm Order"}</button>
              <p className="text-xs text-stone-500">Payment is made on delivery (no online payment for customer orders).</p>
            </form>
          )}
      </div>
    </div>
  );
}
