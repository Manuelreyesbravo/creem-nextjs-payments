import { NextRequest, NextResponse } from "next/server";
import { createBillingPortal } from "@/lib/creem";

export async function POST(req: NextRequest) {
  try {
    const { customer_id } = await req.json();

    if (!customer_id) {
      return NextResponse.json(
        { error: "customer_id is required" },
        { status: 400 }
      );
    }

    const portal = await createBillingPortal(customer_id);

    return NextResponse.json({ portal_url: portal.portal_url });
  } catch (error: any) {
    console.error("Billing portal error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to create portal" },
      { status: 500 }
    );
  }
}
