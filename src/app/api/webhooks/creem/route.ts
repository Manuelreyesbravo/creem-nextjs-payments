import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/creem";

export async function POST(req: NextRequest) {
  const secret = process.env.CREEM_WEBHOOK_SECRET;
  if (!secret) {
    console.error("CREEM_WEBHOOK_SECRET not configured");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  // Get raw body and signature
  const rawBody = await req.text();
  const signature = req.headers.get("creem-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 401 });
  }

  // Verify HMAC-SHA256 signature
  const isValid = verifyWebhookSignature(rawBody, signature, secret);
  if (!isValid) {
    console.error("Invalid webhook signature");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  // Parse event
  const event = JSON.parse(rawBody);
  const { eventType, object } = event;

  console.log(`📩 Webhook received: ${eventType}`);

  // Handle different event types
  switch (eventType) {
    case "checkout.completed":
      console.log("✅ Payment successful:", object.id);
      // TODO: Provision access, send confirmation email, etc.
      break;

    case "subscription.active":
      console.log("🔔 New subscription:", object.id);
      // TODO: Grant subscription access
      break;

    case "subscription.paid":
      console.log("💰 Subscription renewed:", object.id);
      // TODO: Extend subscription period
      break;

    case "subscription.canceled":
      console.log("❌ Subscription canceled:", object.id);
      // TODO: Revoke access at period end
      break;

    case "subscription.expired":
      console.log("⏰ Subscription expired:", object.id);
      // TODO: Revoke access immediately
      break;

    case "refund.created":
      console.log("💸 Refund processed:", object.id);
      // TODO: Handle refund logic
      break;

    default:
      console.log(`Unhandled event: ${eventType}`);
  }

  return NextResponse.json({ received: true });
}
