import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || "pizzahub");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "customer", input: true },
      businessName: { type: "string", required: false, input: true },
      isBlocked: { type: "boolean", defaultValue: false, input: false },
      subscriptionPlan: { type: "string", defaultValue: "free", input: false },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      // Profile updates can never change role, block state or subscription.
      update: { before: async (u) => { const { role, isBlocked, subscriptionPlan, subscriptionExpiresAt, ...safe } = u; return { data: safe }; } },
      create: {
        // Public signup can never create an admin: anything except vendor/customer becomes customer.
        before: async (user) => ({
          data: { ...user, role: ["vendor", "customer"].includes(user.role) ? user.role : "customer" },
        }),
      },
    },
  },
  // Express verifies these tokens through /api/auth/jwks
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id, email: user.email }) } })],
});
