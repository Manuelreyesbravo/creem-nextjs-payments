const CREEM_API_KEY = process.env.CREEM_API_KEY!;
const IS_TEST = CREEM_API_KEY?.startsWith("creem_test") || process.env.NODE_ENV === "development";
const BASE_URL = IS_TEST ? "https://test-api.creem.io" : "https://api.creem.io";

const headers = {
  "x-api-key": CREEM_API_KEY,
  "Content-Type": "application/json",
};

// ─── Checkout ───
export async function createCheckout(params: {
  product_id: string;
  success_url: string;
  cancel_url?: string;
  customer?: { email?: string };
  metadata?: Record<string, string>;
  request_id?: string;
  discount_code?: string;
}) {
  const res = await fetch(`${BASE_URL}/v1/checkouts`, {
    method: "POST",
    headers,
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`Creem checkout error: ${JSON.stringify(err)}`);
  }

  return res.json();
}

// ─── Products ───
export async function listProducts() {
  const res = await fetch(`${BASE_URL}/v1/products/search`, { headers });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProduct(id: string) {
  const res = await fetch(`${BASE_URL}/v1/products?id=${id}`, { headers });
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

// ─── Subscriptions ───
export async function getSubscription(id: string) {
  const res = await fetch(`${BASE_URL}/v1/subscriptions?id=${id}`, { headers });
  if (!res.ok) throw new Error("Failed to fetch subscription");
  return res.json();
}

export async function cancelSubscription(id: string) {
  const res = await fetch(`${BASE_URL}/v1/subscriptions/${id}/cancel`, {
    method: "POST",
    headers,
  });
  if (!res.ok) throw new Error("Failed to cancel subscription");
  return res.json();
}

// ─── Billing Portal ───
export async function createBillingPortal(customer_id: string) {
  const res = await fetch(`${BASE_URL}/v1/customers/billing`, {
    method: "POST",
    headers,
    body: JSON.stringify({ customer_id }),
  });
  if (!res.ok) throw new Error("Failed to create billing portal");
  return res.json();
}

// ─── Webhook Signature Verification ───
export function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string
): boolean {
  const crypto = require("crypto");
  const computed = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  return computed === signature;
}
