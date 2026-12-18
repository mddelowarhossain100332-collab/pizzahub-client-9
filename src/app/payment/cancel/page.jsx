import Link from "next/link";
export default function Cancel() {
  return (
    <div className="container-x py-24 text-center">
      <p className="text-6xl">😕</p><h1 className="section-title mt-4">Payment cancelled</h1>
      <p className="section-sub">No money was charged. You can upgrade any time.</p>
      <Link href="/dashboard/vendor/subscription" className="btn-primary mt-6">Back to Subscription</Link>
    </div>
  );
}
