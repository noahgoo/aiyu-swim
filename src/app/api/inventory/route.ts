import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    // Get all inventory data from Supabase
    const { data, error } = await supabaseAdmin
      .from('inventory')
      .select('item_type, size, quantity')
      .order('item_type')
      .order('size');

    if (error) {
      console.error('Supabase error fetching inventory:', error);
      return NextResponse.json(
        { error: 'Failed to fetch inventory from database' },
        { status: 500 }
      );
    }

    // Define the correct size order
    const sizeOrder = ['XS', 'S', 'M', 'L'];

    // Transform data to match the expected format and sort correctly
    const inventory = {
      tops: {} as Record<string, number>,
      bottoms: {} as Record<string, number>
    };

    // Group by item type first
    const topItems = data?.filter(item => item.item_type === 'top') || [];
    const bottomItems = data?.filter(item => item.item_type === 'bottom') || [];

    // Sort and add tops in correct order
    sizeOrder.forEach(size => {
      const item = topItems.find(item => item.size === size);
      if (item) {
        inventory.tops[size] = item.quantity;
      }
    });

    // Sort and add bottoms in correct order
    sizeOrder.forEach(size => {
      const item = bottomItems.find(item => item.size === size);
      if (item) {
        inventory.bottoms[size] = item.quantity;
      }
    });

    return NextResponse.json(inventory);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inventory' },
      { status: 500 }
    );
  }
} 