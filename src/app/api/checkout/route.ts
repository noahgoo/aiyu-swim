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

    // Calculate the original total from items
    const originalTotal = orderData.items.reduce(
      (sum: number, item: { price: number; quantity: number }) => 
        sum + (item.price * item.quantity), 
      0
    );

    // Use the discounted total from orderData
    const finalTotal = orderData.total;
    
    // Calculate discount ratio to apply proportionally to each item
    const discountRatio = finalTotal / originalTotal;
    
    console.log(`Original total: $${originalTotal}, Final total: $${finalTotal}, Discount ratio: ${discountRatio}`);

    const lineItems = orderData.items.map(
      (item: { name: string; price: number; quantity: number; image: string }) => {
        // Apply the discount ratio to each item's price
        const discountedPrice = Math.round(item.price * discountRatio * 100);
        
        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: item.name,
            },
            unit_amount: discountedPrice,
          },
          quantity: item.quantity,
        };
      }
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
