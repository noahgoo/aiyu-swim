"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { loadRecaptchaScript, executeRecaptcha } from "@/lib/recaptcha";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    const initRecaptcha = async () => {
      if (RECAPTCHA_SITE_KEY) {
        try {
          await loadRecaptchaScript(RECAPTCHA_SITE_KEY);
          setRecaptchaLoaded(true);

          // Hide reCAPTCHA badge
          setTimeout(() => {
            const badge = document.querySelector(".grecaptcha-badge");
            if (badge) {
              (badge as HTMLElement).style.display = "none";
            }
          }, 1000);
        } catch (error) {
          console.error("Failed to load reCAPTCHA:", error);
        }
      }
    };

    initRecaptcha();
  }, [RECAPTCHA_SITE_KEY]);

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
      let recaptchaToken = null;

      // Get reCAPTCHA token if available
      if (RECAPTCHA_SITE_KEY && recaptchaLoaded) {
        try {
          recaptchaToken = await executeRecaptcha(
            RECAPTCHA_SITE_KEY,
            "subscribe_form"
          );
        } catch (error) {
          console.error("reCAPTCHA execution failed:", error);
          setMessage("Security verification failed. Please try again.");
          setIsError(true);
          setIsSubmitting(false);
          return;
        }
      }

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, recaptchaToken }),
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
    } catch {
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
    <footer style={{ backgroundColor: "#EBB4CD" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-8 items-center">
          {/* Left - Angel + Text + Email Form */}
          <div className="flex flex-col items-center lg:items-start space-y-6">
            <div className="relative flex items-center ml-4">
              <div className="w-40 h-40 -mr-8 z-10">
                <Image
                  src="/aiyulogo-09_edited.png"
                  alt="Angel illustration"
                  width={160}
                  height={160}
                  className="object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  className="text-3xl md:text-2xl lg:text-3xl font-lancelot leading-tight whitespace-nowrap"
                  style={{ color: "#CA2128" }}
                >
                  Our emails are cute, too.
                </h3>
              </div>
            </div>

            {/* Email Input and Subscribe Button */}
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col items-center lg:items-end gap-4 w-full"
            >
              <div className="flex justify-center lg:justify-end items-center gap-4 w-full">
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
                  className="px-6 py-3 rounded-full font-semibold text-white shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 border-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
                  style={{
                    backgroundColor: "#CA2128",
                  }}
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </Button>
              </div>

              {/* Success/Error Message */}
              {message && (
                <p
                  className={`text-sm text-center lg:text-left ${
                    isError ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {message}
                </p>
              )}

              {/* reCAPTCHA Privacy Notice */}
              <p className="text-xs text-white/80 text-center lg:text-left mt-2">
                This site is protected by reCAPTCHA and the Google{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
            </form>
          </div>

          {/* Center - Navigation Links */}
          <div className="flex items-center justify-center h-full">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-center">
              <Link
                href="/product"
                className="block hover:opacity-80 transition-opacity text-lg"
                style={{ color: "#FFFFFF" }}
              >
                Shop All
              </Link>
              <Link
                href="/about"
                className="block hover:opacity-80 transition-opacity text-lg"
                style={{ color: "#FFFFFF" }}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block hover:opacity-80 transition-opacity text-lg"
                style={{ color: "#FFFFFF" }}
              >
                Email Us
              </Link>
              <Link
                href="/faq"
                className="block hover:opacity-80 transition-opacity text-lg"
                style={{ color: "#FFFFFF" }}
              >
                FAQ & Shipping
              </Link>
            </div>
          </div>

          {/* Right - Large Aiyu Logo */}
          <div className="flex justify-center items-center">
            <Image
              src="/aiyulogo-12.png"
              alt="Aiyu Logo"
              width={200}
              height={200}
              className="h-50 w-auto object-contain"
            />
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm">
              © {new Date().getFullYear()} Aiyu LLC. All rights reserved.
            </p>
            <a
              href="https://lmkwqsmqbg.goaffpro.com"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 block hover:opacity-80 transition-opacity text-lg"
              style={{ color: "#FFFFFF" }}
            >
              Join Our Affiliate Program
            </a>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link
                href="/privacy-policy"
                className="text-white/80 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-white/80 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/faq"
                className="text-white/80 hover:text-white transition-colors"
              >
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hide reCAPTCHA badge */}
      <style jsx>{`
        .grecaptcha-badge {
          visibility: hidden !important;
          opacity: 0 !important;
          display: none !important;
        }
      `}</style>
    </footer>
  );
}
