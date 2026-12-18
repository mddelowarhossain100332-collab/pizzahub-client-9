"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import DarkToggle from "./DarkToggle";

export function Logo() {
  return <Link href="/" className="text-2xl font-extrabold text-brand">🍕 PizzaHub</Link>;
}

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  const user = session?.user;
  const dash = user ? `/dashboard/${user.role}` : "/sign-in";

  const links = [{ href: "/", label: "Home" }, { href: "/menu", label: "Browse Menu" }];
  if (user) links.push({ href: dash, label: "Dashboard" });

  async function logout() {
    await authClient.signOut();
    setMenu(false);
    toast.success("Logged out");
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-cream/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 font-medium md:flex">
          {links.map((l) => <Link key={l.href} href={l.href} className="hover:text-brand">{l.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <DarkToggle />
          {isPending ? null : user ? (
            <div className="relative">
              <button onClick={() => setMenu(!menu)} className="flex items-center gap-2 rounded-full border border-orange-200 bg-white py-1 pl-1 pr-3">
                <img src={user.image || `https://api.dicebear.com/9.x/initials/svg?seed=${user.name}`} alt="" className="h-8 w-8 rounded-full object-cover" />
                <span className="text-sm font-semibold">{user.name}</span>
              </button>
              {menu && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-orange-100 bg-white p-2 shadow-lg" onClick={() => setMenu(false)}>
                  <Link href={dash} className="block rounded-lg px-3 py-2 hover:bg-orange-50">Dashboard</Link>
                  <Link href={`${dash}/profile`} className="block rounded-lg px-3 py-2 hover:bg-orange-50">Profile Settings</Link>
                  <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-brand hover:bg-orange-50">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/sign-in" className="font-semibold hover:text-brand">Sign In</Link>
              <Link href="/sign-up" className="btn-primary">Sign Up</Link>
            </>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="space-y-1 border-t border-orange-100 bg-cream px-4 py-3 md:hidden" onClick={() => setOpen(false)}>
          {links.map((l) => <Link key={l.href} href={l.href} className="block py-2 font-medium">{l.label}</Link>)}
          {user ? (
            <><Link href={`${dash}/profile`} className="block py-2">Profile Settings</Link>
              <button onClick={logout} className="block py-2 text-brand">Logout</button></>
          ) : (
            <><Link href="/sign-in" className="block py-2">Sign In</Link><Link href="/sign-up" className="btn-primary mt-2 w-full">Sign Up</Link></>
          )}
        </div>
      )}
    </header>
  );
}
