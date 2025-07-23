import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import DOMPurify from "isomorphic-dompurify";
import { RateLimiter } from "limiter";

// Simple in-memory rate limiter (in production, use Redis or similar)
const rateLimiters = new Map();

function getRateLimiter(identifier: string) {
  if (!rateLimiters.has(identifier)) {
    // Allow 3 reviews per hour per IP
    rateLimiters.set(
      identifier,
      new RateLimiter({ tokensPerInterval: 3, interval: "hour" })
    );
  }
  return rateLimiters.get(identifier);
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const rateLimiter = getRateLimiter(ip);

    const hasToken = await rateLimiter.tryRemoveTokens(1);
    if (!hasToken) {
      return NextResponse.json(
        { error: "Too many review submissions. Please try again later." },
        { status: 429 }
      );
    }

    // Check Content-Type
    const contentType = request.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid content type" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { authorName, text } = body;

    // Validate required fields
    if (!authorName || !text) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitizedName = DOMPurify.sanitize(authorName.trim());
    const sanitizedText = DOMPurify.sanitize(text.trim());

    // Additional validation after sanitization
    if (
      !sanitizedName ||
      sanitizedName.length < 2 ||
      sanitizedName.length > 50
    ) {
      return NextResponse.json(
        { error: "Name must be between 2 and 50 characters" },
        { status: 400 }
      );
    }

    // Validate text length
    if (sanitizedText.length < 10 || sanitizedText.length > 500) {
      return NextResponse.json(
        { error: "Review must be between 10 and 500 characters" },
        { status: 400 }
      );
    }

    // Check for suspicious patterns
    const suspiciousPatterns = [
      /<script/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /data:text\/html/i,
      /vbscript:/i,
      /<iframe/i,
      /<object/i,
      /<embed/i,
      /<link/i,
      /<meta/i,
      /<style/i,
      /<form/i,
      /<input/i,
      /<textarea/i,
      /<select/i,
      /<button/i,
      /<img/i,
      /<a\s+href\s*=\s*["']?javascript:/i,
    ];

    for (const pattern of suspiciousPatterns) {
      if (pattern.test(sanitizedName) || pattern.test(sanitizedText)) {
        console.warn("Suspicious content detected:", {
          authorName: sanitizedName,
          text: sanitizedText,
        });
        return NextResponse.json(
          { error: "Invalid content detected" },
          { status: 400 }
        );
      }
    }

    // Check for excessive special characters (potential spam)
    const specialCharRatio =
      (sanitizedText.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || [])
        .length / sanitizedText.length;
    if (specialCharRatio > 0.3) {
      return NextResponse.json(
        { error: "Review contains too many special characters" },
        { status: 400 }
      );
    }

    // Check for repeated characters (potential spam)
    const repeatedChars = /(.)\1{4,}/g;
    if (repeatedChars.test(sanitizedText)) {
      return NextResponse.json(
        { error: "Review contains too many repeated characters" },
        { status: 400 }
      );
    }

    const authorInitial = sanitizedName.charAt(0).toUpperCase();

    if (authorInitial.length === 0) {
      return NextResponse.json(
        { error: "Invalid author name" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("reviews")
      .insert([
        {
          author_name: sanitizedName,
          author_initial: authorInitial,
          text: sanitizedText,
        },
      ])
      .select();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to submit review" },
        { status: 500 }
      );
    }

    const response = NextResponse.json(
      { message: "Review submitted successfully!" },
      { status: 201 }
    );

    // Add security headers
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-XSS-Protection", "1; mode=block");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

    return response;
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch reviews" },
        { status: 500 }
      );
    }

    // Transform the data to match the product page expectations
    const transformedReviews = data.map((review) => ({
      id: review.id, // Use the actual UUID from database
      rating: 5, // Default to 5 stars since we don't have ratings
      text: review.text,
      author: review.author_name,
      initial: review.author_initial,
    }));

    return NextResponse.json(transformedReviews, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
