"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Heart, Package, Mail } from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";

interface OrderData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  size: string;
  product: string;
  price: number;
  orderNumber: string;
  orderDate: string;
}

export default function SuccessPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem("orderData");
    if (storedData) {
      setOrderData(JSON.parse(storedData));
    }
  }, []);

  if (!orderData) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#FACCCF" }}
      >
        <div className="text-center">
          <h1 className="text-2xl font-serif text-red-600 mb-4">
            Order Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            We couldn&apos;t find your order information.
          </p>
          <Link href="/">
            <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-3">
              Return to Home
            </Button>
          </Link>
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
              className="text-4xl md:text-5xl font-serif mb-4"
              style={{ color: "#CA2128" }}
            >
              Order Confirmed!
            </h1>
            <p className="text-xl text-red-700/80 mb-2">
              You are officially an angel 👼
            </p>
            <p className="text-lg text-gray-600">
              Thank you for your order, {orderData.firstName}!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Order Details */}
          <Card className="bg-white/80 backdrop-blur-sm border-red-100">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <Package className="w-5 h-5 mr-2" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Order Number:</span>
                <span className="font-medium text-red-600">
                  {orderData.orderNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Order Date:</span>
                <span className="font-medium">{orderData.orderDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Product:</span>
                <span className="font-medium">The Aiyu Classic</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Size:</span>
                <span className="font-medium">{orderData.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-semibold text-red-600">
                  ${orderData.price}.00
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-red-100">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <Package className="w-5 h-5 mr-2" />
                Shipping Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="font-medium">
                  {orderData.firstName} {orderData.lastName}
                </p>
                <p className="text-gray-600">{orderData.address}</p>
                <p className="text-gray-600">
                  {orderData.city}, {orderData.state} {orderData.zipCode}
                </p>
                <p className="text-gray-600">{orderData.country}</p>
              </div>
              <div className="pt-4 border-t border-red-100">
                <p className="text-sm text-gray-600">
                  <strong>Email:</strong> {orderData.email}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What's Next Section */}
        <Card
          className="text-white mb-12"
          style={{ backgroundColor: "#CA2128" }}
        >
          <CardContent className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              What happens next?
            </h2>
            <div className="max-w-2xl mx-auto space-y-4 text-lg">
              <p>
                📧 You&apos;ll receive a confirmation email shortly with your order
                details
              </p>
              <p>
                📦 Your swimwear will be carefully packaged and shipped within
                3-5 business days
              </p>
              <p>🚚 Track your order using the order number above</p>
              <p className="text-xl font-medium mt-6">
                Get ready to feel amazing in your new Aiyu swimwear!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Welcome Section */}
        <Card className="bg-gradient-to-br from-pink-100 to-pink-200 border-pink-200 text-center">
          <CardContent className="py-12">
            <h2 className="text-3xl md:text-4xl font-serif text-red-600 mb-6">
              Welcome to the{" "}
              <AiyuLogo
                variant="red"
                size="lg"
                className="inline-block align-middle mx-2"
              />{" "}
              family!
            </h2>
            <p className="text-lg text-red-700/80 mb-8 max-w-2xl mx-auto">
              You&apos;re now part of a community that celebrates self-love,
              confidence, and authentic beauty. Follow us on social media for
              styling tips, body-positive content, and exclusive offers.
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
            <h3 className="text-lg font-medium text-red-600">Need Help?</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Our customer support team is here to help with any questions about
            your order.
          </p>
          <p className="text-sm text-gray-500">
            Email us at hello@aiyu.com • We typically respond within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
}
