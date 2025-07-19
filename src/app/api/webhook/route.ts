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
      return NextResponse.json(
        { error: "Webhook Error: No line items found" },
        { status: 400 }
      );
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

    try {
      await updateInventory(items);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error("Inventory update failed:", message);
      return NextResponse.json({ error: message }, { status: 400 });
    }
  }

  return NextResponse.json({ received: true });
}
