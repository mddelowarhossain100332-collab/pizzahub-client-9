import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="text-7xl">🍕</p>
      <h1 className="section-title mt-4">404: This slice is missing</h1>
      <p className="section-sub">The page you are looking for does not exist.</p>
      <Link href="/" className="btn-primary mt-6">Back to Home</Link>
    </div>
  );
}
