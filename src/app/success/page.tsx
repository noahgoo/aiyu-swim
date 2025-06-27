"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Heart, Package, Mail } from "lucide-react";

interface OrderData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  size: string;
  product: string;
  price: number;
  orderId: string;
}

export default function SuccessPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  useEffect(() => {
    const storedOrderData = sessionStorage.getItem("orderData");
    if (storedOrderData) {
      setOrderData(JSON.parse(storedOrderData));
      // Clear the order data after displaying
      sessionStorage.removeItem("orderData");
    }
  }, []);

  if (!orderData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-red-600 mb-4">Loading...</h1>
          <p className="text-gray-700">Retrieving your order details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-red-600 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Thank you for your order, {orderData.firstName}!
          </p>
          <p className="text-gray-600">You are officially an angel. 💕</p>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg flex items-center justify-center">
                  <Heart className="w-8 h-8 text-slate-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {orderData.product}
                  </h3>
                  <p className="text-gray-600">Size: {orderData.size}</p>
                  <p className="text-gray-600">Color: Black</p>
                </div>
                <div className="text-lg font-semibold">${orderData.price}</div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${orderData.price}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>$8.25</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${orderData.price + 8.25}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">
                  Order Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p>
                    <span className="font-medium">Order ID:</span>{" "}
                    {orderData.orderId}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span>{" "}
                    {orderData.email}
                  </p>
                  <p>
                    <span className="font-medium">Date:</span>{" "}
                    {new Date().toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <p>
                    {orderData.firstName} {orderData.lastName}
                  </p>
                  <p>{orderData.address}</p>
                  <p>
                    {orderData.city}, {orderData.state} {orderData.zipCode}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* What's Next */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Email Confirmation
            </h3>
            <p className="text-gray-600 text-sm">
              You'll receive an email confirmation shortly with your order
              details.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Processing</h3>
            <p className="text-gray-600 text-sm">
              Your order will be processed and shipped within 1-2 business days.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Enjoy</h3>
            <p className="text-gray-600 text-sm">
              Get ready to feel amazing in your new Aiyu swimwear!
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-red-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            Welcome to the Aiyu family!
          </h2>
          <p className="text-white/90 mb-6">
            Follow us on social media for styling tips, behind-the-scenes
            content, and exclusive updates.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600"
              >
                Continue Shopping
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Questions about your order? We're here to help!
          </p>
          <p className="text-red-600 font-medium">
            hello@aiyu.com • We typically respond within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
}
