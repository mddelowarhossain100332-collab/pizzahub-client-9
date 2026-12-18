"use client";
import { useParams } from "next/navigation";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import ItemForm from "@/components/ItemForm";
import { Loader, ErrorBox } from "@/components/ui";

export default function EditItem() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(async () => (await api("/vendor/menu")).find((i) => i._id === id) || Promise.reject(new Error("Item not found")), [id]);
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} />;
  return <ItemForm item={data} />;
}
