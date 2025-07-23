"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function ReviewsPage() {
  const [formData, setFormData] = useState({
    authorName: "",
    text: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.authorName || !formData.text) {
      setMessage("Please fill in all fields");
      setIsError(true);
      return;
    }

    // Client-side validation
    const trimmedName = formData.authorName.trim();
    const trimmedText = formData.text.trim();

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setMessage("Name must be between 2 and 50 characters");
      setIsError(true);
      return;
    }

    if (trimmedText.length < 10 || trimmedText.length > 500) {
      setMessage("Review must be between 10 and 500 characters");
      setIsError(true);
      return;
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
      if (pattern.test(trimmedName) || pattern.test(trimmedText)) {
        setMessage("Invalid content detected");
        setIsError(true);
        return;
      }
    }

    // Check for excessive special characters
    const specialCharRatio =
      (trimmedText.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || [])
        .length / trimmedText.length;
    if (specialCharRatio > 0.3) {
      setMessage("Review contains too many special characters");
      setIsError(true);
      return;
    }

    // Check for repeated characters
    const repeatedChars = /(.)\1{4,}/g;
    if (repeatedChars.test(trimmedText)) {
      setMessage("Review contains too many repeated characters");
      setIsError(true);
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Thank you for your review!");
        setIsError(false);
        setFormData({ authorName: "", text: "" });
      } else {
        setMessage(data.error || "Failed to submit review");
        setIsError(true);
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif mb-4" style={{ color: "#CA2128" }}>
            Write a Review
          </h1>
          <p className="text-gray-600">
            Share your experience with our Aiyu swimsuit
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Name *
            </label>
            <Input
              type="text"
              value={formData.authorName}
              onChange={(e) =>
                setFormData({ ...formData, authorName: e.target.value })
              }
              required
              placeholder="Enter your name"
              className="h-12"
            />
          </div>

          {/* Review Text */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Review *
            </label>
            <textarea
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
              required
              rows={6}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-red-500 focus:border-red-500"
              placeholder="Share your experience with our Aiyu swimsuit..."
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-1">
              {formData.text.length}/500 characters
            </p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 rounded-full font-medium tracking-wide"
            style={{ backgroundColor: "#CA2128" }}
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>

          {/* Message Display */}
          {message && (
            <div
              className={`text-center p-4 rounded-md ${
                isError
                  ? "bg-red-50 border border-red-200 text-red-700"
                  : "bg-green-50 border border-green-200 text-green-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* Back to Product */}
          <div className="text-center">
            <Link
              href="/product"
              className="text-sm text-[#CA2128] hover:text-red-700 underline"
            >
              ← Back to Shop
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
