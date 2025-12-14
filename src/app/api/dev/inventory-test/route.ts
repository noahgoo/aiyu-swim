import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const VALID_SIZES = ["XS", "S", "M", "L"];
const VALID_ITEM_TYPES = ["top", "bottom"];

// Validate the secret key from Authorization header
function validateAuth(request: Request): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return false;

  const [type, token] = authHeader.split(" ");
  if (type !== "Bearer" || !token) return false;

  const devSecret = process.env.DEV_TEST_SECRET;
  if (!devSecret) {
    console.error("DEV_TEST_SECRET environment variable is not set");
    return false;
  }

  return token === devSecret;
}

// Get current inventory state
async function getCurrentInventory() {
  const { data, error } = await supabaseAdmin
    .from("inventory")
    .select("item_type, size, quantity")
    .order("item_type")
    .order("size");

  if (error) {
    throw new Error(`Failed to fetch inventory: ${error.message}`);
  }

  const sizeOrder = ["XS", "S", "M", "L"];
  const inventory = {
    tops: {} as Record<string, number>,
    bottoms: {} as Record<string, number>,
  };

  const topItems = data?.filter((item) => item.item_type === "top") || [];
  const bottomItems = data?.filter((item) => item.item_type === "bottom") || [];

  sizeOrder.forEach((size) => {
    const topItem = topItems.find((item) => item.size === size);
    if (topItem) inventory.tops[size] = topItem.quantity;

    const bottomItem = bottomItems.find((item) => item.size === size);
    if (bottomItem) inventory.bottoms[size] = bottomItem.quantity;
  });

  return inventory;
}

// GET: Retrieve current inventory state
export async function GET(request: Request) {
  if (!validateAuth(request)) {
    return NextResponse.json(
      { error: "Unauthorized. Provide valid Bearer token." },
      { status: 401 }
    );
  }

  try {
    const inventory = await getCurrentInventory();
    return NextResponse.json({
      success: true,
      inventory,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

// POST: Update inventory (reduce or add)
export async function POST(request: Request) {
  if (!validateAuth(request)) {
    return NextResponse.json(
      { error: "Unauthorized. Provide valid Bearer token." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { action, itemType, size, quantity } = body;

    // Validate input
    if (!action || !["reduce", "add"].includes(action)) {
      return NextResponse.json(
        { success: false, error: "Invalid action. Use 'reduce' or 'add'." },
        { status: 400 }
      );
    }

    if (!itemType || !VALID_ITEM_TYPES.includes(itemType)) {
      return NextResponse.json(
        { success: false, error: "Invalid itemType. Use 'top' or 'bottom'." },
        { status: 400 }
      );
    }

    const normalizedSize = size?.toUpperCase();
    if (!normalizedSize || !VALID_SIZES.includes(normalizedSize)) {
      return NextResponse.json(
        { success: false, error: `Invalid size. Use one of: ${VALID_SIZES.join(", ")}` },
        { status: 400 }
      );
    }

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 1 || qty > 100) {
      return NextResponse.json(
        { success: false, error: "Invalid quantity. Must be between 1 and 100." },
        { status: 400 }
      );
    }

    // Get state before update
    const previousState = await getCurrentInventory();

    // Calculate the quantity change (negative for reduce, positive for add)
    const quantityChange = action === "reduce" ? -qty : qty;

    // Use the database RPC function for safe update
    const { data, error } = await supabaseAdmin.rpc("update_inventory", {
      p_item_type: itemType,
      p_size: normalizedSize,
      p_quantity_change: quantityChange,
    });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: `Database error: ${error.message}`,
          previousState,
        },
        { status: 500 }
      );
    }

    if (!data && action === "reduce") {
      // Get current stock for error message
      const currentKey = itemType === "top" ? "tops" : "bottoms";
      const available = previousState[currentKey][normalizedSize] || 0;
      return NextResponse.json(
        {
          success: false,
          error: `Insufficient stock. Available: ${available}, Requested: ${qty}`,
          previousState,
        },
        { status: 400 }
      );
    }

    // Get state after update
    const currentState = await getCurrentInventory();

    return NextResponse.json({
      success: true,
      message: `Successfully ${action === "reduce" ? "reduced" : "added"} ${qty} ${itemType}(s) size ${normalizedSize}`,
      operation: {
        action,
        itemType,
        size: normalizedSize,
        quantity: qty,
        quantityChange,
      },
      previousState,
      currentState,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
