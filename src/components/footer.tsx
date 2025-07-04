"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your email address");
      setIsError(true);
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Thanks for subscribing! 💕");
        setIsError(false);
        setEmail(""); // Clear the input
      } else if (response.status === 409) {
        setMessage("You're already subscribed! 💕");
        setIsError(false);
        setEmail(""); // Clear the input
      } else {
        setMessage(data.error || "Something went wrong. Please try again.");
        setIsError(true);
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setIsError(true);
    } finally {
      setIsSubmitting(false);

      // Clear message after 5 seconds
      setTimeout(() => {
        setMessage("");
      }, 5000);
    }
  };
  return (
    <footer style={{ backgroundColor: "#FACCCF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Row - Angel + Text, Navigation Links, Large Logo */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-12">
          {/* Left - Angel + Text */}
          <div className="lg:col-span-2 flex items-center space-x-4">
            <div className="w-24 h-24 flex-shrink-0">
              <Image
                src="/aiyulogo-09_edited.png"
                alt="Angel illustration"
                width={96}
                height={96}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3
                className="text-2xl md:text-3xl font-serif leading-tight"
                style={{ color: "#CA2128" }}
              >
                Our emails are cute, too.
              </h3>
            </div>
          </div>

          {/* Center - Navigation Links */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-1 text-center">
            <div className="space-y-2">
              <Link
                href="/product"
                className="block font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Shop All
              </Link>
              <Link
                href="/about"
                className="block hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                About
              </Link>
            </div>
            <div className="space-y-2">
              <Link
                href="/contact"
                className="block hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Email Us
              </Link>
              <Link
                href="/faq"
                className="block font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                FAQ & Shipping
              </Link>
              {/* <p
                className="cursor-pointer hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Terms of Use
              </p> */}
              {/* <p
                className="cursor-pointer hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                My Account
              </p> */}
            </div>
          </div>

          {/* Right - Large Aiyu Logo */}
          <div className="lg:col-span-1 flex justify-center items-center">
            <Image
              src="/aiyulogo-12.png"
              alt="Aiyu Logo"
              width={200}
              height={200}
              className="h-50 w-auto object-contain"
            />
          </div>
        </div>

        {/* Bottom Row - Email Input and Subscribe Button */}
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex justify-center items-center gap-4">
            {/* Email Input */}
            <Input
              type="email"
              placeholder="Enter your e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="w-full max-w-xs bg-transparent border-b-2 border-t-0 border-l-0 border-r-0 rounded-none px-0 py-2 focus:ring-0"
              style={{
                borderBottomColor: "#CA2128",
                color: "#CA2128",
              }}
            />

            {/* Subscribe Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 rounded-full font-semibold text-white shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 border-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{
                backgroundColor: "#CA2128",
              }}
            >
              {isSubmitting ? "Subscribing..." : "Subscribe Now"}
            </Button>
          </div>

          {/* Success/Error Message */}
          {message && (
            <p
              className={`text-sm text-center ${
                isError ? "text-red-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </footer>
  );
}
