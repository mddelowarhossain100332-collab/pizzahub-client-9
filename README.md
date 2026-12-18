# PizzaHub Client (Next.js)

**Live site:** _add link_ | **Server repo:** _add link_ | **Client repo:** _add link_

## Tech stack
Next.js (App Router), Tailwind CSS v4, Better Auth (MongoDB adapter, jwt plugin, Google OAuth), Framer Motion, Sonner, Lucide

## Environment variables
`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, `MONGODB_URI`, `DB_NAME`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_IMGBB_KEY`

## Run locally
```bash
npm install
cp .env.example .env   # fill values
npm run dev
```
Admin: public signup always creates a customer or vendor. Set `role: "admin"` on one user directly in MongoDB.

## Pages
Public: Home, Browse Menu (search, category/location filter, price sort, pagination). Private: Item Details, Dashboards (Vendor / Customer / Admin), Profile Settings, Payment Success / Cancel.
Role protection: `middleware.js` (session cookie) -> `DashboardShell` (role check, wrong role is redirected) -> Express re-verifies role on every API call.
Optional features: dark/light mode toggle, order status timeline.
