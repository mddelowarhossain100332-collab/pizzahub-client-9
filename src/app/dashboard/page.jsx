"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Loader } from "@/components/ui";

export default function Dashboard() {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  useEffect(() => { if (!isPending) router.replace(data?.user ? `/dashboard/${data.user.role}` : "/sign-in"); }, [isPending, data, router]);
  return <Loader />;
}
