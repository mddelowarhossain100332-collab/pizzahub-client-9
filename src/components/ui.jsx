"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Loader = ({ text = "Loading..." }) => (
  <div className="flex flex-col items-center gap-3 py-20 text-stone-500">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-brand" />{text}
  </div>
);
export const Empty = ({ text }) => <div className="rounded-2xl border border-dashed border-orange-200 bg-white py-16 text-center text-stone-500">🍕 {text}</div>;
export const ErrorBox = ({ message, retry }) => (
  <div className="rounded-2xl bg-red-50 py-10 text-center text-red-700">{message}{retry && <button onClick={retry} className="btn-outline mt-4 block mx-auto">Try again</button>}</div>
);
export const PageTitle = ({ children }) => <h1 className="mb-6 text-2xl font-extrabold">{children}</h1>;
export const StatCard = ({ label, value }) => (
  <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"><p className="text-sm text-stone-500">{label}</p><p className="mt-1 text-3xl font-extrabold text-brand">{value}</p></div>
);
const COLORS = { pending: "bg-amber-100 text-amber-700", approved: "bg-green-100 text-green-700", accepted: "bg-green-100 text-green-700", paid: "bg-green-100 text-green-700", rejected: "bg-red-100 text-red-700", cancelled: "bg-stone-200 text-stone-600", inactive: "bg-stone-200 text-stone-600" };
export const StatusBadge = ({ status }) => <span className={`rounded-full px-3 py-0.5 text-xs font-bold capitalize ${COLORS[status] || "bg-stone-100"}`}>{status}</span>;
export const Table = ({ heads, children }) => (
  <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white">
    <table className="w-full text-left text-sm"><thead className="bg-orange-50 text-xs uppercase text-stone-500"><tr>{heads.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-orange-50">{children}</tbody></table>
  </div>
);
export function StatsChart({ data }) {
  return (
    <div className="mt-6 h-72 rounded-2xl border border-orange-100 bg-white p-4">
      <ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#c8321e" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
    </div>
  );
}
export const Timeline = ({ status }) => {
  const steps = status === "cancelled" ? ["Placed", "Cancelled"] : status === "rejected" ? ["Placed", "Rejected"] : ["Placed", "Accepted"];
  const reached = status === "pending" ? 0 : 1;
  return (
    <ol className="flex items-center gap-2 text-xs">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${i <= reached ? (status === "rejected" || status === "cancelled") && i === 1 ? "bg-red-500" : "bg-green-500" : "bg-stone-300"}`}>{i + 1}</span>{s}{i === 0 && <span className="h-px w-6 bg-stone-300" />}
        </li>
      ))}
    </ol>
  );
};
export const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
