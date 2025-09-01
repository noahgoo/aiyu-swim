import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Set your Labor Day flash sale end time here
    // Sale runs all of September 1st (Labor Day) and all of September 2nd
    // Ends at 11:59 PM Mountain Time on September 2nd, 2025
    const saleEndTime = new Date("2025-09-03T05:59:59Z"); // September 2nd, 2025 at 11:59 PM MDT (UTC-6)

    const now = new Date();
    const isActive = now < saleEndTime;

    return NextResponse.json({
      endTime: saleEndTime.toISOString(),
      isActive,
      message: isActive ? "Labor Day Flash Sale Active" : "Sale has ended",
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
