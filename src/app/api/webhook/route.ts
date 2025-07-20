import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

interface InventoryItem {
  quantity: number;
  topSize?: string;
  bottomSize?: string;
}

async function updateInventory(items: InventoryItem[]) {
  for (const item of items) {
    if (item.topSize) {
      const size = item.topSize.toUpperCase();

      // Use the database function for safe updates
      const { data, error } = await supabaseAdmin.rpc("update_inventory", {
        p_item_type: "top",
        p_size: size,
        p_quantity_change: -item.quantity, // Negative because we're reducing stock
      });

      if (error) {
        console.error("Supabase error updating top inventory:", error);
        throw new Error(
          `Database error updating top size ${size}: ${error.message}`
        );
      }

      if (!data) {
        // Get current stock for error message
        const { data: currentStock } = await supabaseAdmin
          .from("inventory")
          .select("quantity")
          .eq("item_type", "top")
          .eq("size", size)
          .single();

        throw new Error(
          `Not enough stock for Top size ${size}. Available: ${currentStock?.quantity || 0}, Requested: ${item.quantity}`
        );
      }
    }

    if (item.bottomSize) {
      const size = item.bottomSize.toUpperCase();

      // Use the database function for safe updates
      const { data, error } = await supabaseAdmin.rpc("update_inventory", {
        p_item_type: "bottom",
        p_size: size,
        p_quantity_change: -item.quantity, // Negative because we're reducing stock
      });

      if (error) {
        console.error("Supabase error updating bottom inventory:", error);
        throw new Error(
          `Database error updating bottom size ${size}: ${error.message}`
        );
      }

      if (!data) {
        // Get current stock for error message
        const { data: currentStock } = await supabaseAdmin
          .from("inventory")
          .select("quantity")
          .eq("item_type", "bottom")
          .eq("size", size)
          .single();

        throw new Error(
          `Not enough stock for Bottom size ${size}. Available: ${currentStock?.quantity || 0}, Requested: ${item.quantity}`
        );
      }
    }
  }

  console.log("Inventory updated successfully in Supabase");
}

export async function POST(request: Request) {
  const sig = request.headers.get("stripe-signature");
  const body = await request.text();

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig!,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Webhook error: ${message}` },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const sessionWithLineItems = await stripe.checkout.sessions.retrieve(
      event.data.object.id,
      {
        expand: ["line_items.data.price.product"],
      }
    );
    const lineItems = sessionWithLineItems.line_items;

    if (!lineItems) {
      console.error("WEBHOOK ERROR: No line items found for session", event.data.object.id);
      // Return 200 to prevent Stripe retries - this is a data issue, not a webhook failure
      return NextResponse.json({
        received: true,
        error: "No line items found",
        sessionId: event.data.object.id
      });
    }

    const items = lineItems.data
      .filter((item) => item.quantity !== null && item.quantity > 0)
      .map((item) => {
        const price = item.price as Stripe.Price;
        const product = price.product as Stripe.Product;
        return {
          quantity: item.quantity!,
          topSize: product.metadata.topSize,
          bottomSize: product.metadata.bottomSize,
        };
      });

    // Skip inventory update for test orders ($1 total)
    const totalAmount = sessionWithLineItems.amount_total || 0;
    if (totalAmount === 100) {
      // $1.00 in cents
      console.log("Test order detected ($1.00) - skipping inventory update");
      return NextResponse.json({
        received: true,
        message: "Test order processed (inventory not updated)",
      });
    }

    // Attempt inventory update with proper error handling
    try {
      await updateInventory(items);
      console.log(`SUCCESS: Inventory updated for session ${event.data.object.id}`);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      
      // Log detailed error information for business tracking
      console.error("INVENTORY UPDATE FAILED:", {
        sessionId: event.data.object.id,
        error: message,
        items: items,
        totalAmount: totalAmount,
        customerEmail: sessionWithLineItems.customer_details?.email,
        timestamp: new Date().toISOString()
      });
      
      // Send email alert to notify team of critical inventory issues
      try {
        await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'https://aiyuswim.com'}/api/send-alert`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'inventory_error',
            sessionId: event.data.object.id,
            error: message,
            items: items,
            totalAmount: totalAmount / 100, // Convert cents to dollars
            customerEmail: sessionWithLineItems.customer_details?.email,
            customerName: `${sessionWithLineItems.customer_details?.name || 'Unknown'}`,
            timestamp: new Date().toISOString()
          })
        });
      } catch (alertError) {
        console.error("Failed to send inventory alert email:", alertError);
        // Don't throw - webhook must still succeed
      }
      
      // CRITICAL: Return 200 status to prevent Stripe retries
      // The payment succeeded, so we must acknowledge the webhook
      // Inventory issues are business logic problems, not webhook delivery failures
    }
  }

  return NextResponse.json({ received: true });
}
