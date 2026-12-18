"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { CATEGORIES } from "@/lib/constants";
import MenuCard from "./MenuCard";
import { Loader, Empty, ErrorBox } from "./ui";

export default function BrowseMenu() {
  const sp = useSearchParams();
  const [f, setF] = useState({ q: "", category: sp.get("category") || "", location: "", sort: "" });
  const [page, setPage] = useState(1);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setPage(1); };
  const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(f).filter(([, v]) => v)), page, limit: 9 }).toString();
  const { data, loading, error, reload } = useFetch(() => api(`/menu?${qs}`, { auth: false }), [qs]);
  const pages = data ? Math.ceil(data.total / 9) : 0;

  return (
    <div className="container-x py-10">
      <h1 className="section-title text-center">Browse Menu</h1>
      <div className="mt-8 grid gap-3 md:grid-cols-4">
        <input value={f.q} onChange={set("q")} placeholder="Search by name..." className="input" />
        <select value={f.category} onChange={set("category")} className="input"><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <input value={f.location} onChange={set("location")} placeholder="Filter by location..." className="input" />
        <select value={f.sort} onChange={set("sort")} className="input"><option value="">Newest</option><option value="price_asc">Price: Low to High</option><option value="price_desc">Price: High to Low</option></select>
      </div>
      <div className="mt-8">
        {loading ? <Loader text="Loading menu..." /> : error ? <ErrorBox message={error} retry={reload} /> : data.items.length === 0 ? <Empty text="No items match your search." /> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((it) => <MenuCard key={it._id} item={it} />)}</div>
        )}
      </div>
      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="btn-outline !py-1">Prev</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)} className="btn-outline !py-1">Next</button>
        </div>
      )}
    </div>
  );
}
