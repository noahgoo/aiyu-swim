"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Heart, ChevronDown, ExternalLink, Check } from "lucide-react";
import { addToCart } from "@/lib/cart";

export default function ProductPage() {
  const [selectedTopSize, setSelectedTopSize] = useState("");
  const [selectedBottomSize, setSelectedBottomSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showProductInfo, setShowProductInfo] = useState(true);
  const [showReturnPolicy, setShowReturnPolicy] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const productImages = [
    "/product-photo.JPG",
    "/product-top.JPG",
    "/product-bottom.JPG",
  ];

  const isValidForCheckout = selectedTopSize && selectedBottomSize;

  const handleAddToCart = async () => {
    if (!isValidForCheckout) return;

    setIsAddingToCart(true);

    try {
      // Add item to cart
      addToCart({
        name: "LITTLE BLACK TANKINI",
        price: 100.0,
        topSize: selectedTopSize,
        bottomSize: selectedBottomSize,
        quantity: quantity,
        image: "/product-photo.JPG",
      });

      // Show success feedback
      setAddedToCart(true);

      // Reset success state after 2 seconds
      setTimeout(() => {
        setAddedToCart(false);
      }, 2000);

      // Trigger a custom event to update navigation cart count
      window.dispatchEvent(new CustomEvent("cartUpdated"));
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={productImages[selectedImage]}
                alt="Aiyu Swimsuit"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-2 justify-center">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-24 bg-gray-100 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-[#CA2128] ring-2 ring-[#CA2128]/20"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Aiyu Swimsuit ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Product Name */}
            <h1
              className="text-2xl font-medium tracking-wide"
              style={{ color: "#CA2128" }}
            >
              LITTLE BLACK TANKINI
            </h1>

            {/* Price */}
            <p className="text-xl" style={{ color: "#EBB4CD" }}>
              $100.00
            </p>

            {/* Size Selection */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Link
                  href="/sizing-guide"
                  className="text-sm text-[#CA2128] hover:text-red-700 flex items-center gap-1 transition-colors"
                >
                  Size Guide <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              {/* Top Size */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">
                  Top Size *
                </label>
                <Select
                  value={selectedTopSize}
                  onValueChange={setSelectedTopSize}
                >
                  <SelectTrigger className="w-full border-gray-300 rounded-none h-12">
                    <SelectValue placeholder="Select top size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="xs">XS</SelectItem>
                    <SelectItem value="s">S</SelectItem>
                    <SelectItem value="m">M</SelectItem>
                    <SelectItem value="l">L</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bottom Size */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">
                  Bottom Size *
                </label>
                <Select
                  value={selectedBottomSize}
                  onValueChange={setSelectedBottomSize}
                >
                  <SelectTrigger className="w-full border-gray-300 rounded-none h-12">
                    <SelectValue placeholder="Select bottom size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="xs">XS</SelectItem>
                    <SelectItem value="s">S</SelectItem>
                    <SelectItem value="m">M</SelectItem>
                    <SelectItem value="l">L</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Size validation message */}
              {(!selectedTopSize || !selectedBottomSize) && (
                <p className="text-sm text-gray-500">
                  Please select both top and bottom sizes to continue
                </p>
              )}
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Quantity
              </label>
              <Select
                value={quantity.toString()}
                onValueChange={(value) => setQuantity(parseInt(value))}
              >
                <SelectTrigger className="w-full border-gray-300 rounded-none h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                  <SelectItem value="7">7</SelectItem>
                  <SelectItem value="8">8</SelectItem>
                  <SelectItem value="9">9</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                className={`w-full h-12 rounded-full font-medium tracking-wide transition-all ${
                  isValidForCheckout
                    ? "text-white hover:opacity-90"
                    : "text-gray-400 cursor-not-allowed opacity-50"
                }`}
                style={{
                  backgroundColor: isValidForCheckout ? "#CA2128" : "#E5E7EB",
                }}
                disabled={!isValidForCheckout || isAddingToCart}
              >
                {isAddingToCart ? (
                  "ADDING..."
                ) : addedToCart ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    ADDED TO CART
                  </>
                ) : (
                  "ADD TO CART"
                )}
              </Button>
            </div>

            {/* Success Message */}
            {addedToCart && (
              <div className="text-center">
                <p className="text-sm text-green-600 font-medium">
                  Item added to cart successfully!
                </p>
                <Link
                  href="/checkout"
                  className="text-sm text-[#CA2128] hover:text-red-700 underline"
                >
                  View Cart
                </Link>
              </div>
            )}

            {/* Product Info Accordion */}
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div>
                <button
                  onClick={() => setShowProductInfo(!showProductInfo)}
                  className="flex justify-between items-center w-full py-3 text-left"
                >
                  <span className="font-medium text-gray-900">
                    Product Info
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      showProductInfo ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {showProductInfo && (
                  <div className="pb-4 text-sm text-gray-600 leading-relaxed">
                    I'm a product detail. I'm a great place to add more
                    information about your product such as sizing, material,
                    care and cleaning instructions. This is also a great space
                    to write what makes this product special and how your
                    customers can benefit from this item. Buyers like to know
                    what they're getting before they purchase, so give them as
                    much information as possible so they can buy with confidence
                    and certainty.
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200">
                <button
                  onClick={() => setShowReturnPolicy(!showReturnPolicy)}
                  className="flex justify-between items-center w-full py-3 text-left"
                >
                  <span className="font-medium text-gray-900">
                    Return and Refund Policy
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      showReturnPolicy ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {showReturnPolicy && (
                  <div className="pb-4 text-sm text-gray-600 leading-relaxed">
                    I'm a Return and Refund policy. I'm a great place to let
                    your customers know what to do in case they are dissatisfied
                    with their purchase. Having a straightforward refund or
                    exchange policy is a great way to build trust and reassure
                    your customers that they can buy with confidence.
                  </div>
                )}
              </div>
            </div>
          </div>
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
