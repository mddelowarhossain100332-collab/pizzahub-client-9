import Link from "next/link";
import { MapPin, Store } from "lucide-react";

// Fixed image height + flex column keeps every card the same size.
export default function MenuCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:shadow-lg">
      <img src={item.images?.[0]} alt={item.itemName} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-brand">{item.category}</span>
        <h3 className="text-lg font-bold">{item.itemName}</h3>
        <p className="flex items-center gap-1 text-sm text-stone-500"><MapPin size={14} /> {item.location}</p>
        <p className="flex items-center gap-1 text-sm text-stone-500">
          <Store size={14} /> {item.vendor?.name}
          {item.vendor?.premium && <span className="ml-1 rounded bg-accent px-1.5 text-xs font-bold text-white">Premium</span>}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xl font-extrabold text-brand">৳{item.price}</span>
          <Link href={`/menu/${item._id}`} className="btn-primary !px-4 !py-1.5 text-sm">View Details</Link>
        </div>
      </div>
    </div>
  );
}
