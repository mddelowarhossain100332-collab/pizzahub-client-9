"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const PASSWORD_OK = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

export default function AuthForm({ mode }) {
  const signUp = mode === "sign-up";
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("customer");

  async function goAfterLogin() {
    const { data } = await authClient.getSession();
    router.push(params.get("redirect") || `/dashboard/${data?.user?.role || "customer"}`);
    router.refresh();
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (signUp && !PASSWORD_OK.test(f.password)) return toast.error("Password needs 6+ characters, one uppercase and one lowercase letter");
    setLoading(true);
    const { error } = signUp
      ? await authClient.signUp.email({ name: f.name, email: f.email, password: f.password, image: f.image || undefined, role, businessName: role === "vendor" ? f.businessName : undefined })
      : await authClient.signIn.email({ email: f.email, password: f.password });
    setLoading(false);
    if (error) return toast.error(error.message || "Authentication failed");
    toast.success(signUp ? "Account created!" : "Welcome back!");
    goAfterLogin();
  }

  const google = () => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard/customer" });

  return (
    <div className="container-x flex justify-center py-14">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
        <h1 className="text-center text-3xl font-extrabold">{signUp ? "Create your account" : "Welcome back"}</h1>
        {signUp && <input name="name" required placeholder="Full name" className="input" />}
        <input name="email" type="email" required placeholder="Email" className="input" />
        <input name="password" type="password" required placeholder="Password" className="input" />
        {signUp && (
          <>
            <input name="image" type="url" placeholder="Profile image URL (optional)" className="input" />
            <div className="grid grid-cols-2 gap-3">
              {[["customer", "Customer"], ["vendor", "Vendor (Restaurant)"]].map(([v, l]) => (
                <button type="button" key={v} onClick={() => setRole(v)} className={`rounded-lg border-2 px-3 py-2 text-sm font-semibold ${role === v ? "border-brand bg-orange-50 text-brand" : "border-stone-200"}`}>{l}</button>
              ))}
            </div>
            {role === "vendor" && <input name="businessName" required placeholder="Restaurant name" className="input" />}
          </>
        )}
        <button disabled={loading} className="btn-primary w-full">{loading ? "Please wait..." : signUp ? "Sign Up" : "Sign In"}</button>
        <button type="button" onClick={google} className="btn-outline w-full">Continue with Google</button>
        <p className="text-center text-sm text-stone-600">
          {signUp ? "Already have an account? " : "New to PizzaHub? "}
          <Link href={signUp ? "/sign-in" : "/sign-up"} className="font-semibold text-brand">{signUp ? "Sign In" : "Sign Up"}</Link>
        </p>
      </form>
    </div>
  );
}
