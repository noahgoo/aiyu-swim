"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { loadRecaptchaScript, executeRecaptcha } from "@/lib/recaptcha";
import { HONEYPOT_FIELDS } from "@/lib/honeypot";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    // Honeypot fields (will be hidden)
    [HONEYPOT_FIELDS.website]: "",
    [HONEYPOT_FIELDS.phone]: "",
    [HONEYPOT_FIELDS.company]: "",
    [HONEYPOT_FIELDS.fullName]: "",
    [HONEYPOT_FIELDS.emailAddress]: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "success" | "error" | null
  >(null);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  // reCAPTCHA site key (you'll need to set this in environment variables)
  const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // Fetch CSRF token and load reCAPTCHA on component mount
  useEffect(() => {
    const initializeSecurity = async () => {
      try {
        // Fetch CSRF token
        await fetch("/api/csrf", {
          method: "GET",
          credentials: "include", // Include cookies
        });

        // Load reCAPTCHA if site key is available
        if (RECAPTCHA_SITE_KEY) {
          await loadRecaptchaScript(RECAPTCHA_SITE_KEY);
          setRecaptchaLoaded(true);

          // Hide reCAPTCHA badge after it loads
          setTimeout(() => {
            const badge = document.querySelector('.grecaptcha-badge');
            if (badge) {
              (badge as HTMLElement).style.display = 'none';
            }
            // Also try other possible selectors
            const badges = document.querySelectorAll('[style*="position: fixed"][style*="z-index: 1000000"]');
            badges.forEach(badge => {
              (badge as HTMLElement).style.display = 'none';
            });
          }, 1000);
        } else {
          console.warn("reCAPTCHA site key not found. Please set NEXT_PUBLIC_RECAPTCHA_SITE_KEY");
        }
      } catch (error) {
        console.error("Failed to initialize security:", error);
      }
    };

    initializeSecurity();
  }, [RECAPTCHA_SITE_KEY]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSubmissionStatus(null);

    try {
      let recaptchaToken = null;

      // Get reCAPTCHA token if available
      if (RECAPTCHA_SITE_KEY && recaptchaLoaded) {
        try {
          recaptchaToken = await executeRecaptcha(RECAPTCHA_SITE_KEY, 'contact_form');
        } catch (error) {
          console.error("reCAPTCHA execution failed:", error);
          setSubmissionStatus("error");
          return;
        }
      }

      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken
        }),
        credentials: "include", // Include cookies for CSRF validation
      });

      const data = await response.json();

      if (response.ok && !data.error) {
        setSubmissionStatus("success");
        // Reset only the visible form fields
        setFormData(prev => ({
          ...prev,
          name: "",
          email: "",
          subject: "",
          message: ""
        }));
        // Fetch new CSRF token after successful submission
        await fetch("/api/csrf", {
          method: "GET",
          credentials: "include",
        });
      } else if (response.status === 429) {
        // Rate limit exceeded
        setSubmissionStatus("error");
        console.log("Rate limit exceeded");
      } else {
        setSubmissionStatus("error");
      }
    } catch {
      setSubmissionStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Honeypot CSS */}
      <style jsx>{`
        .honeypot-field {
          position: absolute !important;
          left: -9999px !important;
          top: -9999px !important;
          opacity: 0 !important;
          pointer-events: none !important;
          tab-index: -1 !important;
          width: 0 !important;
          height: 0 !important;
          border: none !important;
          margin: 0 !important;
          padding: 0 !important;
          font-size: 0 !important;
          line-height: 0 !important;
        }

        /* Hide reCAPTCHA badge - Multiple selectors for reliability */
        .grecaptcha-badge {
          visibility: hidden !important;
          opacity: 0 !important;
          display: none !important;
        }

        /* Additional selectors in case the class name changes */
        div[style*="position: fixed"][style*="z-index: 1000000"] {
          display: none !important;
        }

        /* Target any reCAPTCHA related badges */
        [data-sitekey] + div,
        .g-recaptcha-badge {
          display: none !important;
        }
      `}</style>
      {/* Hero Section */}
      <section className="py-24" style={{ backgroundColor: "#FACCCF" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-5xl md:text-6xl font-lancelot mb-8 tracking-wider"
            style={{ color: "#CA2128" }}
          >
            Get in Touch
          </h1>
          <p className="text-xl text-red-700/80 leading-relaxed font-avenir">
            We&apos;d love to hear from you. Send us a message and we&apos;ll
            respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-avenir text-red-600 mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-700">hello@aiyuswim.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">
                    Response Time
                  </h3>
                  <p className="text-gray-700">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Based In</h3>
                  <p className="text-gray-700">Utah, USA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-avenir text-red-600 mb-8">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot Fields - Hidden from humans, visible to bots */}
              <div className="honeypot-field">
                <label htmlFor={HONEYPOT_FIELDS.website}>Website</label>
                <input
                  type="text"
                  id={HONEYPOT_FIELDS.website}
                  name={HONEYPOT_FIELDS.website}
                  value={formData[HONEYPOT_FIELDS.website]}
                  onChange={handleInputChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="honeypot-field">
                <label htmlFor={HONEYPOT_FIELDS.phone}>Phone</label>
                <input
                  type="tel"
                  id={HONEYPOT_FIELDS.phone}
                  name={HONEYPOT_FIELDS.phone}
                  value={formData[HONEYPOT_FIELDS.phone]}
                  onChange={handleInputChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="honeypot-field">
                <label htmlFor={HONEYPOT_FIELDS.company}>Company</label>
                <input
                  type="text"
                  id={HONEYPOT_FIELDS.company}
                  name={HONEYPOT_FIELDS.company}
                  value={formData[HONEYPOT_FIELDS.company]}
                  onChange={handleInputChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Real form fields */}
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Send Message"}
              </Button>

              {/* reCAPTCHA Privacy Notice - Required when badge is hidden */}
              <p className="text-xs text-gray-500 mt-2">
                This site is protected by reCAPTCHA and the Google{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 hover:underline"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 hover:underline"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
            </form>

            {submissionStatus === "success" && (
              <div className="mt-6 bg-red-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">
                  Message Sent!
                </h4>
                <p className="text-gray-700 text-sm">
                  Thank you for your message! We&apos;ll get back to you soon.
                </p>
              </div>
            )}
            {submissionStatus === "error" && (
              <div className="mt-6 bg-red-100 rounded-lg p-4">
                <h4 className="font-medium text-red-900 mb-2">
                  Something went wrong
                </h4>
                <p className="text-red-800 text-sm">
                  There was an error sending your message. Please try again
                  later.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="py-16" style={{ backgroundColor: "#CA2128" }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-lancelot text-white mb-4">
            Stay Connected
          </h2>
          <p className="text-white/90 mb-6">
            Follow us on social media for the latest updates and
            behind-the-scenes content.
          </p>
          <div className="flex justify-center items-center space-x-3">
            <a
              href="https://instagram.com/aiyuswim"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2 hover:bg-white/30 transition-colors"
            >
              <Instagram className="w-5 h-5 text-white" />
              <span className="text-white font-medium">@aiyuswim</span>
            </a>
          </div>
        </div>
      </section>

      {/* Fixed Logo Icon - Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50">
        <Image
          src="/aiyulogo-13.png"
          alt="Aiyu Logo"
          width={64}
          height={64}
          className="w-16 h-16 object-contain"
        />
      </div>
    </div>
  );
}
