import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Check if sale is active via environment variable
    const IS_SALE_ACTIVE = process.env.LABOR_DAY_SALE === 'true';
    
    // Default sale end time (you can customize this)
    const SALE_END_TIME = process.env.SALE_END_TIME || "2025-09-03T05:59:59Z";
    const saleEndTime = new Date(SALE_END_TIME);

    const now = new Date();
    const timeHasNotExpired = now < saleEndTime;
    
    // Sale is active only if both environment variable is true AND time hasn't expired
    const isActive = IS_SALE_ACTIVE && timeHasNotExpired;

    return NextResponse.json({
      endTime: saleEndTime.toISOString(),
      isActive,
      message: isActive 
        ? "Labor Day Flash Sale Active" 
        : IS_SALE_ACTIVE 
          ? "Sale has ended" 
          : "Sale is not currently active",
    });
  } catch (error) {
    console.error("Error in sale-timer API:", error);
    return NextResponse.json(
      { error: "Failed to get sale information" },
      { status: 500 }
    );
  }
}

// Optional: Add POST endpoint to update sale end time (for admin use)
export async function POST(request: Request) {
  try {
    const { endTime } = await request.json();

    if (!endTime) {
      return NextResponse.json(
        { error: "End time is required" },
        { status: 400 }
      );
    }

    // In a real app, you'd save this to a database
    // For now, we'll just validate the format
    const parsedEndTime = new Date(endTime);
    if (isNaN(parsedEndTime.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message:
        "Sale end time would be updated to: " + parsedEndTime.toISOString(),
      note: "In production, this would be saved to database",
    });
  } catch (error) {
    console.error("Error updating sale timer:", error);
    return NextResponse.json(
      { error: "Failed to update sale information" },
      { status: 500 }
    );
  }
}
