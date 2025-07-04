"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShoppingBag, CreditCard, Truck } from "lucide-react";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedSize, setSelectedSize] = useState("");
  const [orderData, setOrderData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  useEffect(() => {
    const size = searchParams?.get("size");
    if (size) {
      setSelectedSize(size);
    }
  }, [searchParams]);

  const handleInputChange = (field: keyof typeof orderData, value: string) => {
    setOrderData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields: (keyof typeof orderData)[] = [
      "email",
      "firstName",
      "lastName",
      "address",
      "city",
      "state",
      "zipCode",
    ];
    const missingFields = requiredFields.filter((field) => !orderData[field]);

    if (missingFields.length > 0) {
      alert("Please fill in all required fields");
      return;
    }

    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    // Store order data for success page
    const completeOrder = {
      ...orderData,
      size: selectedSize,
      product: "The Aiyu Classic",
      price: 100,
      orderNumber: `AIYU-${Date.now().toString().slice(-6)}`,
      orderDate: new Date().toLocaleDateString(),
    };

    sessionStorage.setItem("orderData", JSON.stringify(completeOrder));

    // Redirect to success page
    router.push("/success");
  };

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: "#FACCCF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-serif mb-4"
            style={{ color: "#CA2128" }}
          >
            Complete Your Order
          </h1>
          <p className="text-xl text-red-700/80">
            You&apos;re one step away from becoming an angel
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Customer Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-red-100">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <CreditCard className="w-5 h-5 mr-2" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600">Contact</h3>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={orderData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="border-red-200 focus:border-red-400"
                    />
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600">Name</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        required
                        value={orderData.firstName}
                        onChange={(e) =>
                          handleInputChange("firstName", e.target.value)
                        }
                        className="border-red-200 focus:border-red-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        required
                        value={orderData.lastName}
                        onChange={(e) =>
                          handleInputChange("lastName", e.target.value)
                        }
                        className="border-red-200 focus:border-red-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600 flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    Shipping Address
                  </h3>
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      required
                      value={orderData.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      className="border-red-200 focus:border-red-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        required
                        value={orderData.city}
                        onChange={(e) =>
                          handleInputChange("city", e.target.value)
                        }
                        className="border-red-200 focus:border-red-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        required
                        value={orderData.state}
                        onChange={(e) =>
                          handleInputChange("state", e.target.value)
                        }
                        className="border-red-200 focus:border-red-400"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        required
                        value={orderData.zipCode}
                        onChange={(e) =>
                          handleInputChange("zipCode", e.target.value)
                        }
                        className="border-red-200 focus:border-red-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Select
                        value={orderData.country}
                        onValueChange={(value) =>
                          handleInputChange("country", value)
                        }
                      >
                        <SelectTrigger className="border-red-200 focus:border-red-400">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="United States">
                            United States
                          </SelectItem>
                          <SelectItem value="Canada">Canada</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Size Selection */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600">
                    Size Selection
                  </h3>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="border-red-200 focus:border-red-400">
                      <SelectValue placeholder="Select your size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="XS">XS</SelectItem>
                      <SelectItem value="S">S</SelectItem>
                      <SelectItem value="M">M</SelectItem>
                      <SelectItem value="L">L</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-600">
                    Need help with sizing?{" "}
                    <a
                      href="/sizing-guide"
                      className="text-red-600 hover:text-red-700 underline"
                    >
                      View our size guide
                    </a>
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-4 text-lg tracking-wider"
                >
                  Complete Order - $100
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="bg-white/80 backdrop-blur-sm border-red-100 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Product */}
              <div className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg">
                <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center">
                  <div className="text-red-600">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-red-600">The Aiyu Classic</h3>
                  <p className="text-sm text-gray-600">Premium Swimsuit</p>
                  {selectedSize && (
                    <p className="text-sm text-red-600 font-medium">
                      Size: {selectedSize}
                    </p>
                  )}
                </div>
                <div className="ml-auto">
                  <p className="font-semibold text-red-600">$100</p>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-3 pt-4 border-t border-red-100">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">$100.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">$0.00</span>
                </div>
                <div className="flex justify-between text-lg font-semibold pt-3 border-t border-red-100">
                  <span className="text-red-600">Total</span>
                  <span className="text-red-600">$100.00</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-3 pt-4 border-t border-red-100">
                <div className="flex items-center text-sm text-gray-600">
                  <Truck className="w-4 h-4 mr-2 text-red-600" />
                  Free shipping on all orders
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <ShoppingBag className="w-4 h-4 mr-2 text-red-600" />
                  30-day return policy
                </div>
              </div>
            </CardContent>
          </Card>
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

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
