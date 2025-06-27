"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Heart, Star, Truck, Shield, ArrowLeft, Info } from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";

const sizes = ["XS", "S", "M", "L"];

export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState("");

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size before proceeding to checkout.");
      return;
    }
    window.location.href = `/checkout?size=${selectedSize}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      {/* Product Header */}
      <section className="py-12 bg-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            The Aiyu Classic
          </h1>
          <p className="text-xl text-white/90">
            Premium swimwear designed for the perfect human - you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-slate-200 rounded-2xl flex items-center justify-center">
              <div className="text-center text-slate-600">
                <div className="w-32 h-32 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-16 h-16 text-slate-600" />
                </div>
                <p className="text-xl">Main Product Image</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-blue-100 to-slate-200 rounded-lg flex items-center justify-center"
                >
                  <Heart className="w-8 h-8 text-slate-600" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">
                The Aiyu Classic
              </h1>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-2 text-slate-600">(127 reviews)</span>
                </div>
                <Badge variant="secondary">Bestseller</Badge>
              </div>
              <div className="text-4xl font-bold text-slate-900 mb-6">$100</div>
            </div>

            <div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Experience ultimate comfort and style with our signature
                one-piece swimsuit. Crafted from premium recycled materials with
                UPF 50+ sun protection, this timeless design features adjustable
                straps, built-in support, and a flattering silhouette that moves
                with you.
              </p>
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-lg font-semibold">Size</Label>
                <Link
                  href="/sizing-guide"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  Size Guide
                </Link>
              </div>
              <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
                <div className="grid grid-cols-4 gap-3">
                  {sizes.map((size) => (
                    <div key={size}>
                      <RadioGroupItem
                        value={size}
                        id={size}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={size}
                        className="flex items-center justify-center h-12 border-2 border-slate-200 rounded-lg cursor-pointer peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white hover:border-slate-400 transition-colors font-medium"
                      >
                        {size}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {/* Buy Button */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 text-lg"
                onClick={handleBuyNow}
              >
                Buy Now - $100
              </Button>
              <p className="text-sm text-slate-600 text-center">
                Free shipping on all orders • 30-day returns
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">UPF 50+</h3>
                <p className="text-sm text-slate-600">Sun protection</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  Sustainable
                </h3>
                <p className="text-sm text-slate-600">Recycled materials</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  Free Shipping
                </h3>
                <p className="text-sm text-slate-600">On all orders</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Details</h2>
            <div className="space-y-4 text-slate-700">
              <div>
                <h3 className="font-semibold text-slate-900">Materials</h3>
                <p>78% Recycled Nylon, 22% Lycra</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Features</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Adjustable straps</li>
                  <li>Built-in shelf bra with removable cups</li>
                  <li>Medium coverage</li>
                  <li>Chlorine resistant</li>
                  <li>Quick-dry fabric</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Care Instructions
                </h3>
                <p>
                  Hand wash cold, lay flat to dry. Do not bleach, iron, or dry
                  clean.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Size & Fit
            </h2>
            <div className="space-y-4 text-slate-700">
              <p>Model is 5'8" wearing size S</p>
              <p>True to size with a comfortable, supportive fit</p>
              <p>Designed to fit and flatter all body types</p>
              <Link
                href="/sizing-guide"
                className="inline-block text-blue-600 hover:text-blue-800 underline mt-4"
              >
                View detailed size guide →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
