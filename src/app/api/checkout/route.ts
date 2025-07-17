import { NextResponse } from "next/server";
import Stripe from "stripe";
import { validateOrderPricing, validateCartItems } from "@/lib/pricing";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

export async function POST(request: Request) {
  try {
    const { orderData } = await request.json();
    console.log("Received orderData:", JSON.stringify(orderData, null, 2));
    const origin = request.headers.get("origin") || "http://localhost:3000";

    // Validate cart items structure
    const cartValidation = validateCartItems(orderData.items);
    if (!cartValidation.isValid) {
      console.error("Cart validation failed:", cartValidation.error);
      return NextResponse.json(
        { error: cartValidation.error },
        { status: 400 }
      );
    }

    // Validate pricing on server side to prevent manipulation
    const pricingValidation = validateOrderPricing(orderData);
    if (!pricingValidation.isValid) {
      console.error("Price validation failed:", pricingValidation.error);
      return NextResponse.json(
        { error: "Price validation failed. Please refresh and try again." },
        { status: 400 }
      );
    }

    // Use the validated total from server calculation
    const finalTotal = pricingValidation.expectedTotal;

    // Calculate the original total for logging
    const originalTotal = orderData.items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    );

    console.log(
      `Server-validated total: $${finalTotal}, Original total: $${originalTotal}`
    );

    // Calculate discount ratio to apply to each item
    const discountRatio = finalTotal / originalTotal;

    const lineItems = orderData.items.map(
      (item: {
        name: string;
        price: number;
        quantity: number;
        image: string;
        topSize?: string;
        bottomSize?: string;
      }) => {
        // Apply the discount ratio to each item's price
        const discountedPrice = Math.round(item.price * discountRatio * 100);

        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: item.name,
              metadata: {
                topSize: item.topSize,
                bottomSize: item.bottomSize,
              },
              tax_code: "txcd_99999999", // General tax code for clothing
            },
            unit_amount: discountedPrice,
          },
          quantity: item.quantity,
        };
      }
    );

    console.log("Generated lineItems:", JSON.stringify(lineItems, null, 2));
    console.log("Discount ratio:", discountRatio);
    console.log("Final total for Stripe:", finalTotal);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      metadata: {
        orderNumber: orderData.orderNumber,
      },
      // Enable automatic tax calculation
      automatic_tax: {
        enabled: true,
      },
      // Collect customer address for tax calculation
      customer_creation: "always",
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["US", "CA"], // Add more countries as needed
      },
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (error: unknown) {
    console.error("Error creating Stripe session:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Error details:", errorMessage);
    return NextResponse.json(
      { error: `Error creating Stripe session: ${errorMessage}` },
      { status: 500 }
    );
  }
}
