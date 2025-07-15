import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

export async function POST(request: Request) {
  try {
    const { orderData } = await request.json();
    console.log("Received orderData:", JSON.stringify(orderData, null, 2));
    const origin = request.headers.get("origin") || "";

    const lineItems = orderData.items.map(
      (item: { name: string; price: number; quantity: number }) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            images: ["https://via.placeholder.com/150"],
          },
          unit_amount: item.price * 100,
        },
        quantity: item.quantity,
      })
    );
    console.log("Generated lineItems:", JSON.stringify(lineItems, null, 2));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      metadata: {
        orderNumber: orderData.orderNumber,
      },
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (error) {
    console.error("Error creating Stripe session:", error);
    return NextResponse.json(
      { error: "Error creating Stripe session" },
      { status: 500 }
    );
  }
}
