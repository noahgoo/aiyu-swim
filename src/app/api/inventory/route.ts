import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

interface InventoryItem {
  item_type: string;
  size: string;
  quantity: number;
}

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 30; // 30 requests per minute

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

export async function GET(request: Request) {
  // Basic rate limiting
  const ip =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    // Get all inventory data from Supabase
    const { data, error } = await supabaseAdmin
      .from("inventory")
      .select("item_type, size, quantity")
      .order("item_type")
      .order("size");

    if (error) {
      console.error("Supabase error fetching inventory:", error);
      return NextResponse.json(
        { error: "Failed to fetch inventory from database" },
        { status: 500 }
      );
    }

    // Define the correct size order
    const sizeOrder = ["XS", "S", "M", "L"];

    // Transform data to match the expected format and sort correctly
    const inventory = {
      tops: {} as Record<string, number>,
      bottoms: {} as Record<string, number>,
    };

    // Group by item type first
    const topItems =
      data?.filter((item: InventoryItem) => item.item_type === "top") || [];
    const bottomItems =
      data?.filter((item: InventoryItem) => item.item_type === "bottom") || [];

    // Sort and add tops in correct order
    sizeOrder.forEach((size) => {
      const item = topItems.find((item: InventoryItem) => item.size === size);
      if (item) {
        inventory.tops[size] = item.quantity;
      }
    });

    // Sort and add bottoms in correct order
    sizeOrder.forEach((size) => {
      const item = bottomItems.find(
        (item: InventoryItem) => item.size === size
      );
      if (item) {
        inventory.bottoms[size] = item.quantity;
      }
    });

    // Add security headers
    const response = NextResponse.json(inventory);
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate"
    );
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "DENY");

    return response;
  } catch (error) {
    console.error("Error fetching inventory:", error);
    return NextResponse.json(
      { error: "Failed to fetch inventory" },
      { status: 500 }
    );
  }
}
