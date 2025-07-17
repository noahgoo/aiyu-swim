"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

interface FAQSection {
  title: string;
  questions: {
    question: string;
    answer: string;
  }[];
}

const faqData: FAQSection[] = [
  {
    title: "Shipping",
    questions: [
      {
        question: "How long does shipping take?",
        answer:
          "All orders are carefully packed in-house. Please allow 1-2 business days for processing before your order ships out.\n\n All orders will be delivered within 10-14 business days once shipped!",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "We currently do not offer international shipping, but we hope to expand soon!\n\n Sign up for our email list or follow us on Instagram @aiyuswim to be the first to know when we start shipping worldwide!",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes! Once your order ships, you'll receive a confirmation email with a tracking number. Use this to monitor your package every step of the way.",
      },
      {
        question: "What if my package is lost or damaged?",
        answer:
          "If you received an item that is defective or not what you ordered, please reach out to our email hello@aiyuswim.com within 5 days of receiving your order, and we’ll make it right.",
      },
    ],
  },
  {
    title: "Sizing",
    questions: [
      {
        question: "How do I find my size?",
        answer:
          "Check out our detailed size guide with measurements for bust, waist, and hips. If you're between sizes, we recommend sizing up for comfort.",
      },
      {
        question: "What if I order the wrong size?",
        answer:
          "No worries! If you ordered the wrong size, we offer free exchanges within 14 days of receiving your order, as long as the swimsuit is unworn, unwashed, and in its original condition with tags and hygiene liner intact.\n\n Just reach out to us at hello@aiyuswim.com with your order number, and we’ll help you get the right fit. Check our Return & Exchanges FAQ below for more information.",
      },
      {
        question: "Do your swimsuits run small or large?",
        answer:
          "Our Little Black Tankini is designed to fit true to size, but we recommend adjusting based on your bust:\n •	If you have a larger bust or prefer more coverage/support, consider sizing up.\n •	If you have a smaller bust or prefer a snugger fit, you may prefer to size down.\n\n Need help choosing? Check out our Size Guide or email us—we’re always happy to help you find your best fit.",
      },
    ],
  },
  {
    title: "Returns & Exchanges",
    questions: [
      {
        question: "What's your return policy?",
        answer:
          "We accept returns or exchanges on unworn, unwashed, and undamaged items with original tags and hygiene liners attached, within 14 days of delivery. If you received an item that is defective or not what you ordered, please reach out within 5 days of receiving your order, and we’ll make it right.",
      },
      {
        question: "How do I start a return or exchange?",
        answer:
          "To start a return or exchange, please email us at hello@aiyuswim.com with your order number and reason for return. We do not accept returns that show signs of wear, deodorant marks, stains, or damage.",
      },
      {
        question: "How long will it take to get my refund?",
        answer:
          "A refund will be issued to your original payment method once your return is received and inspected. We recommend using a trackable shipping service when returning items.",
      },
      {
        question: "Is it free to return?",
        answer:
          "As a small-batch brand, we do not offer free returns at this time. Return shipping costs are the responsibility of the customer unless the item arrived damaged or incorrect.",
      },
      {
        question: "Can I return items I bought on sale?",
        answer:
          "Sale items are eligible for size exchange or store credit as long as they meet our return policy requirements:\n •	Unworn and unwashed\n •	Tags and hygiene liner still attached\n •	Returned within 14 days of delivery \n\nFinal sale items (if marked as such) are not eligible for return or exchange.\n We’re a small brand doing our best to reduce waste and overproduction—thank you for your support and understanding!\n\n If you have any questions, don’t hesitate to reach out at hello@aiyuswim.com",
      },
    ],
  },
  {
    title: "Ordering & Payment",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, Mastercard, American Express) through our checkout process on Stripe.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Yes! We use Stripe to process payments, which uses industry-leading encryption and security protocols to ensure your payment information is fully protected.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "Orders can be modified or cancelled within 2 hours of placement. Contact us immediately at hello@aiyuswim.com if you need changes.",
      },
      {
        question: "Do you offer discounts or promotions?",
        answer:
          "Yes! We occasionally offer special promotions and discounts—especially for email subscribers. Currently you can get 10% off your first order when you sign up for our emails!\n\n Be sure to follow us on Instagram @aiyuswim so you don’t miss out on upcoming drops, promos, and exclusive offers.",
      },
    ],
  },
  {
    title: "Community",
    questions: [
      {
        question: "How can I share my Aiyu photos?",
        answer:
          "We love seeing you in Aiyu! Tag us @aiyuswim on Instagram or use #aiyuswim to be featured on our page!",
      },
      {
        question: "Can I become an Aiyu ambassador?",
        answer:
          "We’re always looking to partner with people who align with our mission—celebrating self-love, sustainability, and timeless style.\n\nIf you’re passionate about what Aiyu stands for and want to help us spread the word, we’d love to hear from you.\n\nReach out to us at hello@aiyuswim.com with a bit about yourself and why you’d be a great fit.\n\nLet’s create something beautiful together!",
      },
      {
        question: "How can I stay updated on new releases?",
        answer:
          "Follow us on Instagram @aiyuswim and sign up for our email list to be the first to know about new collections and exclusive launches.",
      },
    ],
  },
];

function FAQPageContent() {
  const searchParams = useSearchParams();
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [openQuestions, setOpenQuestions] = useState<{
    [key: string]: boolean;
  }>({});

  useEffect(() => {
    const section = searchParams.get("section");
    if (section === "returns") {
      setOpenSections((prev) => ({
        ...prev,
        "Returns & Exchanges": true,
      }));

      // Scroll to the Returns & Exchanges section after it opens
      setTimeout(() => {
        const element = document.getElementById("returns-exchanges");
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100); // Small delay to ensure section has opened
    }
  }, [searchParams]);

  const toggleSection = (sectionTitle: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle],
    }));
  };

  const toggleQuestion = (questionId: string) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-red-50 border-b border-red-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="flex items-center text-red-600 hover:text-red-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-lancelot mb-6"
            style={{ color: "#CA2128" }}
          >
            Frequently Asked Questions
          </h1>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-4">
          {faqData.map((section, sectionIndex) => (
            <div
              key={section.title}
              id={
                section.title === "Returns & Exchanges"
                  ? "returns-exchanges"
                  : undefined
              }
              className="border border-red-200 rounded-lg overflow-hidden"
              style={
                section.title === "Returns & Exchanges"
                  ? { scrollMarginTop: "120px" }
                  : undefined
              }
            >
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full px-6 py-4 bg-white hover:bg-red-50 transition-colors flex items-center justify-between text-left"
              >
                <h2
                  className="text-xl font-medium"
                  style={{ color: "#CA2128" }}
                >
                  {section.title}
                </h2>
                <ChevronDown
                  className={`w-5 h-5 text-red-600 transition-transform ${
                    openSections[section.title] ? "transform rotate-180" : ""
                  }`}
                />
              </button>

              {/* Section Content */}
              {openSections[section.title] && (
                <div className="border-t border-red-200">
                  {section.questions.map((item, questionIndex) => {
                    const questionId = `${sectionIndex}-${questionIndex}`;
                    return (
                      <div
                        key={questionId}
                        className="border-b border-red-100 last:border-b-0"
                      >
                        {/* Question */}
                        <button
                          onClick={() => toggleQuestion(questionId)}
                          className="w-full px-6 py-4 bg-red-25 hover:bg-red-50 transition-colors flex items-center justify-between text-left"
                        >
                          <h3 className="font-medium text-gray-900">
                            {item.question}
                          </h3>
                          <ChevronDown
                            className={`w-4 h-4 text-gray-600 transition-transform ${
                              openQuestions[questionId]
                                ? "transform rotate-180"
                                : ""
                            }`}
                          />
                        </button>

                        {/* Answer */}
                        {openQuestions[questionId] && (
                          <div className="px-6 py-4 bg-white whitespace-pre-line">
                            <p className="text-gray-700">{item.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 p-8 bg-red-50 rounded-lg">
          <h3 className="text-2xl font-medium text-red-600 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-700 mb-6">
            Can&apos;t find what you&apos;re looking for? We&apos;re here to
            help!
          </p>
          <Link
            href="/contact"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-medium hover:bg-red-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>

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

export default function FAQPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FAQPageContent />
    </Suspense>
  );
}
