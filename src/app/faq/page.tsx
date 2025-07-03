"use client";

import { useState } from "react";
import { ChevronDown, ArrowLeft } from "lucide-react";
import Link from "next/link";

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
          "Standard shipping is 3-7 business days. Free shipping on all orders.",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "Yes! We ship to most countries worldwide. Shipping rates calculated at checkout.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes, you'll receive a tracking number via email once your order ships. You can track your package through our shipping partner's website.",
      },
      {
        question: "What if my package is lost or damaged?",
        answer:
          "If your package is lost in transit or arrives damaged, please contact us immediately. We'll work with the shipping carrier to resolve the issue and ensure you receive your order.",
      },
    ],
  },
  {
    title: "Sizing?",
    questions: [
      {
        question: "How do I find my size?",
        answer:
          "Check out our detailed size guide with measurements for bust, waist, and hips. If you're between sizes, we recommend sizing up for comfort.",
      },
      {
        question: "What if I order the wrong size?",
        answer:
          "No worries! We offer easy exchanges within 30 days. Just make sure the item is unworn with tags attached.",
      },
      {
        question: "Do your swimsuits run small or large?",
        answer:
          "Our swimsuits are designed to have a snug, supportive fit. They're true to size, but if you prefer a looser fit, consider sizing up.",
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
          "To start a return or exchange, please email us at aiyuswim@gmail.com with your order number and reason for return. We do not accept returns that show signs of wear, deodorant marks, stains, or damage.",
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
          "All sale items and discounted orders are final sale and cannot be returned or exchanged.",
      },
    ],
  },
  {
    title: "Ordering & Payment",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and other secure payment methods through our checkout.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Yes! We use industry-standard SSL encryption to protect your payment information. We never store your credit card details on our servers.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "Orders can be modified or cancelled within 2 hours of placement. After that, your order is being prepared for shipment. Contact us immediately if you need changes.",
      },
      {
        question: "Do you offer discounts or promotions?",
        answer:
          "Yes! Follow us on social media and sign up for our newsletter to be the first to know about sales, new releases, and exclusive offers.",
      },
    ],
  },
  {
    title: "Community",
    questions: [
      {
        question: "How can I share my Aiyu photos?",
        answer:
          "We love seeing you in Aiyu! Tag us @aiyuswim on Instagram and use #AiyuSwim to be featured on our page.",
      },
      {
        question: "Do you have a loyalty program?",
        answer:
          "We're working on launching a loyalty program for our amazing customers. Stay tuned for updates!",
      },
      {
        question: "Can I become an Aiyu ambassador?",
        answer:
          "We're always looking for passionate swimmers to join our community! Email us at aiyuswim@gmail.com with your social media handles and why you love Aiyu.",
      },
      {
        question: "How can I stay updated on new releases?",
        answer:
          "Follow us on Instagram @aiyuswim and sign up for our newsletter to be the first to know about new collections and exclusive launches.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [openQuestions, setOpenQuestions] = useState<{
    [key: string]: boolean;
  }>({});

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
            className="text-4xl md:text-5xl font-serif mb-6"
            style={{ color: "#CA2128" }}
          >
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-700">
            Find answers to common questions about Aiyu swimwear.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-4">
          {faqData.map((section, sectionIndex) => (
            <div
              key={section.title}
              className="border border-red-200 rounded-lg overflow-hidden"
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
                          <div className="px-6 py-4 bg-white">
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
            Can't find what you're looking for? We're here to help!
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
        <img
          src="/aiyulogo-13.png"
          alt="Aiyu Logo"
          className="w-16 h-16 object-contain"
        />
      </div>
    </div>
  );
}
