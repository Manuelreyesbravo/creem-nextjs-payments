import { NextRequest, NextResponse } from "next/server";
import { createCheckout } from "@/lib/creem";

export async function POST(req: NextRequest) {
  try {
    const { product_id, customer_email } = await req.json();

    if (!product_id) {
      return NextResponse.json(
        { error: "product_id is required" },
        { status: 400 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const checkout = await createCheckout({
      product_id,
      success_url: `${appUrl}/success`,
      cancel_url: `${appUrl}/cancel`,
      customer: customer_email ? { email: customer_email } : undefined,
      request_id: `checkout_${Date.now()}`,
    });

    return NextResponse.json({
      checkout_url: checkout.checkout_url,
      id: checkout.id,
    });
  } catch (error: any) {
    console.error("Checkout error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to create checkout" },
      { status: 500 }
    );
  }
}
