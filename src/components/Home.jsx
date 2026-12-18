"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Truck, ShieldCheck, Flame, Search, ShoppingBag, Smile } from "lucide-react";
import { api } from "@/lib/auth-client";
import MenuCard from "./MenuCard";

const CATEGORIES = [
  { name: "Classic Pizzas", emoji: "🍕" }, { name: "Vegetarian Pizzas", emoji: "🥬" },
  { name: "Meat Lovers", emoji: "🥓" }, { name: "Specialty / Gourmet Pizzas", emoji: "✨" },
  { name: "Sides & Appetizers", emoji: "🍟" }, { name: "Beverages & Desserts", emoji: "🥤" },
];
const WHY = [
  { icon: Flame, title: "Always Hot & Fresh", text: "Local kitchens bake after you order, so your pizza arrives hot." },
  { icon: Truck, title: "Fast Local Delivery", text: "Choose your delivery date and address and the restaurant handles the rest." },
  { icon: ShieldCheck, title: "Verified Restaurants", text: "Every menu item is reviewed by our admins before it goes live." },
];
const STEPS = [
  { icon: Search, title: "Find your pizza", text: "Search and filter by category or area." },
  { icon: ShoppingBag, title: "Place your order", text: "Pick a delivery date and add your address." },
  { icon: Smile, title: "Enjoy", text: "Track the status and enjoy your meal." },
];
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

export default function Home() {
  const [items, setItems] = useState(null);
  useEffect(() => {
    api("/menu/featured", { auth: false }).then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <>
      <section className="relative">
        <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="container-x relative py-28 text-white md:py-40">
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">Hot & Fresh Pizza Delivered to Your Door</h1>
          <p className="mt-5 max-w-xl text-lg text-stone-200">Discover local pizza shops, browse their menus and order your favourites in a few clicks.</p>
          <Link href="/menu" className="btn-primary mt-8 !px-8 !py-3 text-lg">Explore Pizza Menu</Link>
        </motion.div>
      </section>

      <section className="container-x py-16">
        <motion.div {...fade} className="text-center">
          <h2 className="section-title">Featured Menu Items</h2>
          <p className="section-sub">Handpicked favourites from our approved restaurants.</p>
        </motion.div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items === null
            ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-96 animate-pulse rounded-2xl bg-orange-100" />)
            : items.map((it) => <MenuCard key={it._id} item={it} />)}
        </div>
        {items?.length === 0 && <p className="mt-8 text-center text-stone-500">No menu items yet. Check back soon!</p>}
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <motion.div {...fade} className="text-center"><h2 className="section-title">Pizza Categories</h2><p className="section-sub">Find exactly what you are craving.</p></motion.div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((c) => (
              <Link key={c.name} href={`/menu?category=${encodeURIComponent(c.name)}`} className="flex h-36 flex-col items-center justify-center gap-2 rounded-2xl border border-orange-100 bg-cream p-3 text-center font-semibold transition hover:-translate-y-1 hover:border-brand hover:shadow-md">
                <span className="text-4xl">{c.emoji}</span>{c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <motion.div {...fade} className="text-center"><h2 className="section-title">Why Choose PizzaHub?</h2><p className="section-sub">Built for pizza lovers and local restaurants alike.</p></motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WHY.map(({ icon: Icon, title, text }) => (
            <motion.div key={title} {...fade} className="rounded-2xl border border-orange-100 bg-white p-6 text-center shadow-sm">
              <Icon className="mx-auto h-10 w-10 text-brand" /><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-stone-600">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <motion.div {...fade} className="text-center"><h2 className="section-title">How PizzaHub Works</h2><p className="section-sub">From craving to doorstep in three steps.</p></motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <motion.div key={title} {...fade} className="rounded-2xl bg-cream p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white"><Icon /></span>
                <h3 className="mt-4 text-xl font-bold">{i + 1}. {title}</h3><p className="mt-2 text-stone-600">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
