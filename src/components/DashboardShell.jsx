"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Loader } from "./ui";

const NAV = {
  vendor: [["Overview", ""], ["My Menu Items", "/menu"], ["Add Menu Item", "/add"], ["Customer Orders", "/orders"], ["Subscription", "/subscription"], ["Profile Settings", "/profile"]],
  customer: [["Overview", ""], ["My Orders", "/orders"], ["Profile Settings", "/profile"]],
  admin: [["Overview", ""], ["Manage Users", "/users"], ["Manage Menu Items", "/menu"], ["Transactions", "/transactions"], ["Profile Settings", "/profile"]],
};

export default function DashboardShell({ role, children }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  // Frontend guard (the server re-checks the role on every API call)
  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/sign-in");
    else if (user.role !== role) router.replace(`/dashboard/${user.role}`);
  }, [isPending, user, role, router]);

  if (isPending || !user || user.role !== role) return <Loader text="Loading dashboard..." />;
  const base = `/dashboard/${role}`;
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className={`${open ? "block" : "hidden"} fixed inset-y-16 left-0 z-40 w-64 overflow-y-auto border-r border-orange-100 bg-white p-4 md:static md:block`}>
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-orange-50 p-3">
          <img src={user.image || `https://api.dicebear.com/9.x/initials/svg?seed=${user.name}`} alt="" className="h-11 w-11 rounded-full object-cover" />
          <div className="min-w-0"><p className="truncate font-bold">{user.name}</p><p className="text-xs capitalize text-brand">{role}</p></div>
        </div>
        <nav className="space-y-1" onClick={() => setOpen(false)}>
          {NAV[role].map(([label, href]) => (
            <Link key={label} href={base + href} className={`block rounded-lg px-3 py-2 font-medium ${path === base + href ? "bg-brand text-white" : "hover:bg-orange-50"}`}>{label}</Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1 p-4 md:p-8">
        <button className="mb-4 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle sidebar">{open ? <X /> : <Menu />}</button>
        {children}
      </section>
    </div>
  );
}
