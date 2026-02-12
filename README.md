# Creem Next.js Payments — Complete Integration Guide

Full working example of **Creem payments** in a **Next.js 15** application using the **App Router**.

Covers one-time payments, subscriptions, webhook handling, billing portal, and more.

![Creem + Next.js](https://img.shields.io/badge/Creem-Next.js-F97316?style=for-the-badge)

## 🎬 Video Tutorial

> 📺 [Watch the full tutorial on YouTube](#) — step-by-step walkthrough of everything in this repo.

## Features

- ✅ **Creem SDK** — Official TypeScript SDK (`creem` package)
- ✅ **Checkout Sessions** — One-time payments & subscriptions
- ✅ **Webhook Handling** — HMAC-SHA256 signature verification
- ✅ **Billing Portal** — Let users manage subscriptions
- ✅ **Success/Cancel Pages** — Post-payment flows
- ✅ **Pricing Page** — Dynamic product listing from Creem API
- ✅ **Server Actions** — Secure API calls (no secrets in client)
- ✅ **App Router** — Next.js 15 latest patterns
- ✅ **TypeScript** — Full type safety
- ✅ **Tailwind CSS** — Clean, responsive UI

## Quick Start

```bash
# Clone
git clone https://github.com/Manuelreyesbravo/creem-nextjs-payments.git
cd creem-nextjs-payments

# Install
bun install

# Configure
cp .env.example .env.local
# Add your Creem API key and webhook secret

# Run
bun dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
CREEM_API_KEY=creem_your_api_key
CREEM_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Get your API key from the [Creem Dashboard → Developers](https://creem.io/dashboard/developers).

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── checkout/route.ts      # Create checkout sessions
│   │   ├── billing/route.ts       # Customer billing portal
│   │   └── webhooks/creem/route.ts # Webhook handler
│   ├── pricing/page.tsx           # Pricing page with products
│   ├── success/page.tsx           # Post-payment success
│   ├── cancel/page.tsx            # Payment cancelled
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── components/
│   ├── PricingCard.tsx            # Product pricing card
│   └── CheckoutButton.tsx         # Checkout trigger button
└── lib/
    └── creem.ts                   # Creem SDK config
```

## How It Works

### 1. Create Checkout Session

```typescript
// POST /api/checkout
const response = await fetch(`${CREEM_API}/v1/checkouts`, {
  method: "POST",
  headers: {
    "x-api-key": process.env.CREEM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    product_id: "prod_xxx",
    success_url: `${APP_URL}/success`,
  }),
});
```

### 2. Handle Webhooks

```typescript
// POST /api/webhooks/creem
const signature = req.headers.get("creem-signature");
const computed = crypto
  .createHmac("sha256", WEBHOOK_SECRET)
  .update(rawBody)
  .digest("hex");

if (computed !== signature) {
  return new Response("Invalid", { status: 401 });
}
```

### 3. Billing Portal

```typescript
// POST /api/billing
const response = await fetch(`${CREEM_API}/v1/customers/billing`, {
  method: "POST",
  headers: { "x-api-key": CREEM_API_KEY },
  body: JSON.stringify({ customer_id }),
});
```

## Creem vs Stripe

| Feature | Creem | Stripe |
|---------|-------|--------|
| Fees | 2.9% + $0.30 | 3.4% + $0.30 |
| Setup time | ~5 min | ~30 min |
| Merchant of Record | ✅ Yes | ❌ No |
| Tax handling | ✅ Automatic | ❌ Manual |
| Indie hacker focus | ✅ Built for us | ❌ Enterprise-first |

## Timestamps (Video)

- `0:00` — Why Creem for indie hackers
- `1:00` — Account setup & API keys
- `2:00` — Project setup & SDK install
- `3:30` — Creating products in Creem
- `5:00` — Checkout session API route
- `7:00` — Pricing page with checkout buttons
- `9:00` — Webhook handler & signature verification
- `11:00` — Success & cancel pages
- `12:30` — Subscription flow
- `14:00` — Billing portal
- `15:30` — Full live demo
- `17:00` — Deploy & next steps

## Resources

- [Creem Documentation](https://docs.creem.io)
- [Creem SDK (npm)](https://www.npmjs.com/package/creem)
- [Next.js Documentation](https://nextjs.org/docs)
- [Creem Discord](https://discord.gg/q3GKZs92Av)

## License

MIT — built by [Manuel Reyes](https://github.com/Manuelreyesbravo) for [LatamFlows](https://latamflows.com)
