import { NextResponse } from "next/server";
import Stripe from "stripe";
import * as fs from "fs/promises";
import path from "path";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

const inventoryPath = path.join(process.cwd(), "src", "lib", "inventory.json");

interface InventoryItem {
  quantity: number;
  topSize?: string;
  bottomSize?: string;
}

async function updateInventory(items: InventoryItem[]) {
  const currentInventory = JSON.parse(
    await fs.readFile(inventoryPath, "utf-8")
  );

  for (const item of items) {
    if (item.topSize) {
      const size = item.topSize.toUpperCase();
      if (currentInventory.tops[size] >= item.quantity) {
        currentInventory.tops[size] -= item.quantity;
      } else {
        throw new Error(`Not enough stock for Top size ${size}.`);
      }
    }
    if (item.bottomSize) {
      const size = item.bottomSize.toUpperCase();
      if (currentInventory.bottoms[size] >= item.quantity) {
        currentInventory.bottoms[size] -= item.quantity;
      } else {
        throw new Error(`Not enough stock for Bottom size ${size}.`);
      }
    }
  }

  await fs.writeFile(inventoryPath, JSON.stringify(currentInventory, null, 2));
  console.log("Inventory updated successfully");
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
      return NextResponse.json({ error: message }, { status: 400 });
    }
  }

  return NextResponse.json({ received: true });
}
