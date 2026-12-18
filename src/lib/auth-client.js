"use client";
import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [jwtClient(), inferAdditionalFields({
    user: { role: { type: "string" }, businessName: { type: "string" }, subscriptionPlan: { type: "string" } },
  })],
});

// Fetch helper for the Express API: attaches the JWT, throws a readable Error on failure.
export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const { data } = await authClient.token();
    if (data?.token) headers.Authorization = `Bearer ${data.token}`;
  }
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { method, headers, body: body && JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "Something went wrong");
  return json;
}
