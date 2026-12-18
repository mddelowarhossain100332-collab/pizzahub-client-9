import Link from "next/link";
import { Logo } from "./Navbar";

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-label="X"><path d="M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.6 22H2.5l7.7-8.8L1.8 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20Z" /></svg>
);

export default function Footer() {
  return (
    <footer className="bg-ink text-stone-300">
      <div className="container-x grid gap-8 py-12 md:grid-cols-4">
        <div>
          <div className="[&_a]:text-white"><Logo /></div>
          <p className="mt-3 text-sm">Hot, fresh pizza from the best local restaurants, delivered to your door.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li><li><Link href="/menu">Browse Menu</Link></li>
            <li><Link href="/sign-in">Sign In</Link></li><li><Link href="/sign-up">Sign Up</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Contact</h4>
          <ul className="space-y-2 text-sm"><li>support@pizzahub.com</li><li>+880 1700-000000</li><li>Dhaka, Bangladesh</li></ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><XIcon /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-sm">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-sm">Instagram</a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-sm">© 2026 PizzaHub. All rights reserved.</p>
    </footer>
  );
}
