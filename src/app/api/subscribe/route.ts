import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Flodesk API configuration
    const FLODESK_API_KEY = process.env.FLODESK_API_KEY;
    const FLODESK_SEGMENT_ID = process.env.FLODESK_SEGMENT_ID;

    // Debug logging (remove this after testing)
    console.log("Environment check:", {
      hasApiKey: !!FLODESK_API_KEY,
      hasSegmentId: !!FLODESK_SEGMENT_ID,
      apiKeyLength: FLODESK_API_KEY?.length || 0,
      segmentIdLength: FLODESK_SEGMENT_ID?.length || 0,
    });

    if (!FLODESK_API_KEY || !FLODESK_SEGMENT_ID) {
      console.error("Missing Flodesk configuration:", {
        FLODESK_API_KEY: !!FLODESK_API_KEY,
        FLODESK_SEGMENT_ID: !!FLODESK_SEGMENT_ID,
      });
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Subscribe to Flodesk - Updated to use correct API endpoint
    const flodeskResponse = await fetch(
      `https://api.flodesk.com/v1/subscribers`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(FLODESK_API_KEY + ":").toString("base64")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          first_name: "", // Optional: you can add first name field later
          last_name: "", // Optional: you can add last name field later
          ...(FLODESK_SEGMENT_ID && { segment_ids: [FLODESK_SEGMENT_ID] }), // Add to segment if provided
        }),
      }
    );

    if (!flodeskResponse.ok) {
      const errorData = await flodeskResponse.text();
      console.error("Flodesk API error:", errorData);

      // Handle specific Flodesk errors
      if (flodeskResponse.status === 409) {
        return NextResponse.json(
          { error: "Email already subscribed" },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "Failed to subscribe" },
        { status: 500 }
      );
    }

    const result = await flodeskResponse.json();

    return NextResponse.json(
      { message: "Successfully subscribed!", subscriber: result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
