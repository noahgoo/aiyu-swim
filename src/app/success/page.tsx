"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Heart, Mail } from "lucide-react";
import { clearCart } from "@/lib/cart";
import { trackConversion, formatLineItems, formatDiscountCodes } from "@/lib/goaffpro";

interface OrderData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    topSize: string;
    bottomSize: string;
    image: string;
  }>;
  total: number;
  promoCodes?: string[];
  orderNumber: string;
  orderDate: string;
}

function SuccessContent() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [conversionTracked, setConversionTracked] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const storedData = sessionStorage.getItem("orderData");
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setOrderData(parsedData);
    }
  }, []);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (orderData && sessionId && !emailSent) {
      const sendEmailAndClearCart = async () => {
        try {
          await fetch("/api/send-email", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ orderData }),
          });
          setEmailSent(true);
          clearCart(); // Clear the cart after successful order
          window.dispatchEvent(new CustomEvent("cartUpdated")); // Update cart UI
        } catch (error) {
          console.error(
            "Failed to send confirmation email or clear cart:",
            error
          );
        }
      };
      sendEmailAndClearCart();
    }
  }, [orderData, searchParams, emailSent]);

  // Track conversion with Goaffpro
  useEffect(() => {
    if (orderData && !conversionTracked) {
      try {
        const goaffproOrderData = {
          number: orderData.orderNumber,
          total_price: orderData.total,
          currency: "USD",
          customer: {
            email: orderData.email,
            first_name: orderData.firstName,
            last_name: orderData.lastName,
          },
          line_items: formatLineItems(orderData.items),
          discount_codes: orderData.promoCodes ? formatDiscountCodes(orderData.promoCodes, orderData.total) : [],
          shipping_address: {
            address1: orderData.address,
            city: orderData.city,
            province: orderData.state,
            zip: orderData.zipCode,
            country: orderData.country,
          },
          created_at: orderData.orderDate,
          tags: "online_order",
        };

        trackConversion(goaffproOrderData);
        setConversionTracked(true);
        
        console.log("Goaffpro conversion tracked:", goaffproOrderData);
      } catch (error) {
        console.error("Error tracking conversion with Goaffpro:", error);
      }
    }
  }, [orderData, conversionTracked]);

  if (!orderData) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#FACCCF" }}
      >
        <div className="text-center">
          <h1 className="text-2xl font-avenir text-red-600 mb-4">
            Loading Order Details...
          </h1>
          <p className="text-gray-600 mb-6 font-avenir">
            Please wait while we confirm your payment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
            <h1
              className="text-4xl md:text-5xl font-lancelot mb-4"
              style={{ color: "#CA2128" }}
            >
              Order Confirmed!
            </h1>
            <p className="text-xl text-red-700/80 mb-2 font-avenir">
              You are officially an angel
            </p>
            <p className="text-lg text-gray-600 font-avenir">
              Thank you for your order, {orderData.firstName}!
            </p>
          </div>
        </div>

        {/* What's Next Section */}
        <Card
          className="text-white mb-12"
          style={{ backgroundColor: "#CA2128" }}
        >
          <CardContent className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-3xl md:text-4xl font-lancelot mb-6">
              What happens next?
            </h2>
            <div className="max-w-2xl mx-auto space-y-4 text-lg font-avenir">
              <p>
                You&apos;ll receive a confirmation email shortly with your order
                details
              </p>
              <p>
                Your swimwear will be carefully packaged and shipped within 3-10
                business days
              </p>
              <p>Track your order using the order number above</p>
              <p className="text-xl font-medium mt-6">
                Get ready to feel amazing in your new Aiyu swimwear!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Welcome Section */}
        <Card className="bg-gradient-to-br from-pink-100 to-pink-200 border-pink-200 text-center">
          <CardContent className="py-12">
            <h2
              className="text-3xl md:text-4xl font-avenir mb-6"
              style={{ color: "#CA2128" }}
            >
              Welcome to the Aiyu family!
            </h2>
            <p className="text-lg text-red-700/80 mb-8 max-w-2xl mx-auto font-avenir">
              Thanks for joining us on this journey! We&apos;re excited to grow
              a community where self-love meets timeless swimwear.
            </p>
            <p className="text-lg text-red-700/80 mb-8 max-w-2xl mx-auto font-avenir">
              We&apos;d love to hear your thoughts! Leave us a review or message
              us on instagram @aiyuswim where we also share styling tips, bts,
              and exclusive offers!
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link href="/about">
                <Button
                  variant="outline"
                  className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8 py-3"
                >
                  Learn More About Us
                </Button>
              </Link>
              <Link href="/contact">
                <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-3">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Support Section */}
        <div className="text-center mt-12 pt-8 border-t border-red-100">
          <div className="flex items-center justify-center mb-4">
            <Mail className="w-5 h-5 text-red-600 mr-2" />
            <h3 className="text-lg font-medium text-red-600 font-avenir">
              Need Help?
            </h3>
          </div>
          <p className="text-gray-600 mb-4 font-avenir">
            We&apos;re here to answer any questions about your order.
          </p>
          <p className="text-sm text-gray-500 font-avenir">
            Email us at aiyuswim@gmail.com • We typically respond within 24
            hours
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
