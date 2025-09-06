"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronDown,
  ExternalLink,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { addToCart } from "@/lib/cart";
import { trackPerformance } from "@/lib/performance";

export default function ProductPage() {
  const [selectedTopSize, setSelectedTopSize] = useState("");
  const [selectedBottomSize, setSelectedBottomSize] = useState("");
  const [quantity, setQuantity] = useState(1);
<<<<<<< Updated upstream
  const [pricing, setPricing] = useState({
    isLoading: true,
    regularPrice: 125.0,
    salePrice: 93.75,
    endOfSeasonPrice: 100.0,
    isSaleActive: false,
    isEndOfSeasonSale: false,
=======
  const [pricing, setPricing] = useState({ 
    isLoading: true, 
    regularPrice: 125.00, 
    salePrice: 93.75, 
    endOfSeasonPrice: 100.00,
    isSaleActive: false,
    isEndOfSeasonSale: false 
>>>>>>> Stashed changes
  });

  // Sizes to show "Only a few left!" - customize these lists as needed
  const lowStockTopSizes = ["XS", "M"];
  const lowStockBottomSizes = ["XS", "M", "L"];

  // Fetch current pricing from API
  useEffect(() => {
    async function fetchPricing() {
      try {
        const response = await fetch("/api/pricing");
        if (response.ok) {
          const data = await response.json();
          setPricing({
            isLoading: false,
            regularPrice: data.regularPrice,
            salePrice: data.salePrice,
            endOfSeasonPrice: data.endOfSeasonPrice,
            isSaleActive: data.isSaleActive,
<<<<<<< Updated upstream
            isEndOfSeasonSale: data.isEndOfSeasonSale,
=======
            isEndOfSeasonSale: data.isEndOfSeasonSale
>>>>>>> Stashed changes
          });
        } else {
          console.error("Failed to fetch pricing");
          setPricing((prev) => ({ ...prev, isLoading: false }));
        }
      } catch (error) {
        console.error("Error fetching pricing:", error);
        setPricing((prev) => ({ ...prev, isLoading: false }));
      }
    }

    fetchPricing();
  }, []);
  const [showProductInfo, setShowProductInfo] = useState(true);
  const [showReturnPolicy, setShowReturnPolicy] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeMessage, setSubscribeMessage] = useState("");
  const [isSubscribeError, setIsSubscribeError] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const [isSliding, setIsSliding] = useState(false);
  const [inventory, setInventory] = useState<{
    tops: Record<string, number>;
    bottoms: Record<string, number>;
  }>({
    tops: {},
    bottoms: {},
  });
  const [inventoryLoading, setInventoryLoading] = useState(true);
  const [inventoryError, setInventoryError] = useState("");
  const reviewsContainerRef = useRef(null);
  const [userReviews, setUserReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Load inventory from API
  useEffect(() => {
    const startTime = performance.now();

    async function loadInventory() {
      try {
        const response = await fetch("/api/inventory");
        if (response.ok) {
          const data = await response.json();
          setInventory(data);

          // Track product page performance
          const loadTime = performance.now() - startTime;
          trackPerformance.productView("the-aiyu-tankini", loadTime);
        } else {
          setInventoryError("Failed to load inventory");
        }
      } catch (error) {
        console.error("Failed to load inventory:", error);
        setInventoryError("Failed to load inventory");
      } finally {
        setInventoryLoading(false);
      }
    }
    loadInventory();
  }, []);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch("/api/reviews");
        if (response.ok) {
          const data = await response.json();
          setUserReviews(data);
        }
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setReviewsLoading(false);
      }
    }

    fetchReviews();
  }, []);

  // Calculate maximum available quantity based on selected sizes
  const getMaxAvailableQuantity = useCallback(() => {
    if (!selectedTopSize || !selectedBottomSize) return 10;

    const topStock = inventory.tops[selectedTopSize.toUpperCase()] || 0;
    const bottomStock =
      inventory.bottoms[selectedBottomSize.toUpperCase()] || 0;

    return Math.min(topStock, bottomStock, 10); // Cap at 10 for UI
  }, [selectedTopSize, selectedBottomSize, inventory]);

  // Get available quantity options
  const getAvailableQuantityOptions = () => {
    const maxQty = getMaxAvailableQuantity();
    const options = [];

    for (let i = 1; i <= Math.min(maxQty, 10); i++) {
      options.push(i);
    }

    return options;
  };

  // Check if current quantity is valid
  const isQuantityValid = () => {
    const maxQty = getMaxAvailableQuantity();
    return quantity <= maxQty;
  };

  // Auto-adjust quantity if it exceeds available stock
  useEffect(() => {
    const maxQty = getMaxAvailableQuantity();
    if (quantity > maxQty && maxQty > 0) {
      setQuantity(maxQty);
    }
  }, [
    selectedTopSize,
    selectedBottomSize,
    inventory,
    quantity,
    getMaxAvailableQuantity,
  ]);

  // Check if checkout is valid
  const isValidForCheckout =
    selectedTopSize &&
    selectedBottomSize &&
    isQuantityValid() &&
    !inventoryLoading &&
    !inventoryError;

<<<<<<< Updated upstream
=======
  // Get stock warning message
  const getStockWarning = () => {
    if (!selectedTopSize || !selectedBottomSize) return null;

    const topStock = inventory.tops[selectedTopSize.toUpperCase()] || 0;
    const bottomStock =
      inventory.bottoms[selectedBottomSize.toUpperCase()] || 0;
    const maxQty = Math.min(topStock, bottomStock);

    if (maxQty === 0) {
      return "This size combination is out of stock";
    } else if (maxQty < 5) {
      return "Limited stock available";
    }

    return null;
  };


>>>>>>> Stashed changes
  const productImages = [
    "/product_photos/product-photo-main.png",
    "/product_photos/product-photo-side.png",
    "/product_photos/product-photo-back.png",
    "/product_photos/product-photo-multi.png",
  ];

  const handleAddToCart = async () => {
    if (!isValidForCheckout) return;

    const startTime = performance.now();
    setIsAddingToCart(true);

    try {
<<<<<<< Updated upstream
      const currentPrice = pricing.isEndOfSeasonSale
        ? pricing.endOfSeasonPrice
        : pricing.isSaleActive
          ? pricing.salePrice
          : pricing.regularPrice;
=======
      const currentPrice = pricing.isEndOfSeasonSale ? pricing.endOfSeasonPrice : (pricing.isSaleActive ? pricing.salePrice : pricing.regularPrice);
>>>>>>> Stashed changes
      const result = addToCart(
        {
          name: "THE AIYU TANKINI",
          price: currentPrice,
          topSize: selectedTopSize,
          bottomSize: selectedBottomSize,
          quantity: quantity,
          image: "/product_photos/product-photo-main.png",
        },
        inventory
      );

      if (result.success) {
        setAddedToCart(true);
        window.dispatchEvent(new CustomEvent("cartUpdated"));

        // Track add to cart performance
        const actionTime = performance.now() - startTime;
        trackPerformance.addToCart("the-aiyu-tankini", actionTime);
      } else {
        alert(result.error || "Failed to add item to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add item to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setSubscribeMessage("Please enter your email address");
      setIsSubscribeError(true);
      return;
    }

    setIsSubmitting(true);
    setSubscribeMessage("");
    setIsSubscribeError(false);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubscribeMessage(
          "You're subscribed! Check your email for your code! 💕"
        );
        setIsSubscribeError(false);
        setEmail("");
      } else if (response.status === 409) {
        setSubscribeMessage(
          "You're already subscribed! Check your email for your code! 💕"
        );
        setIsSubscribeError(false);
        setEmail("");
      } else {
        setSubscribeMessage(
          data.error || "Something went wrong. Please try again."
        );
        setIsSubscribeError(true);
      }
    } catch {
      setSubscribeMessage("Something went wrong. Please try again.");
      setIsSubscribeError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDismissMessage = () => {
    setAddedToCart(false);
    setEmail("");
    setSubscribeMessage("");
    setIsSubscribeError(false);
  };

  const nextReviews = () => {
    const reviewsPerPage = 3;
    const maxIndex = userReviews.length - reviewsPerPage;
    setCurrentReviewIndex((prev) =>
      prev >= maxIndex ? maxIndex : prev + reviewsPerPage
    );
  };

  const prevReviews = () => {
    const reviewsPerPage = 3;
    setCurrentReviewIndex((prev) => (prev <= 0 ? 0 : prev - reviewsPerPage));
  };

  const getCurrentReviews = () => {
    // If no reviews or still loading, return empty array
    if (reviewsLoading || !userReviews || userReviews.length === 0) {
      return [];
    }

    const current: Array<{
      id: string | number;
      rating: number;
      text: string;
      author: string;
      initial: string;
    }> = [];
    const reviewsPerPage = 3;
    const totalPages = Math.ceil(userReviews.length / reviewsPerPage);
    const currentPage = Math.floor(currentReviewIndex / reviewsPerPage);

    // If we're on the last page and there are fewer than 3 reviews remaining
    if (currentPage === totalPages - 1) {
      const remainingReviews =
        userReviews.length % reviewsPerPage || reviewsPerPage;
      for (let i = 0; i < remainingReviews; i++) {
        current.push(userReviews[currentReviewIndex + i]);
      }
    } else {
      // Show 3 reviews for full pages
      for (let i = 0; i < reviewsPerPage; i++) {
        current.push(userReviews[currentReviewIndex + i]);
      }
    }
    return current;
  };

  const handleSlide = (direction: "left" | "right") => {
    setSlideDirection(direction);
    setIsSliding(true);
    setTimeout(() => {
      if (direction === "left") prevReviews();
      else nextReviews();
      setIsSliding(false);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden max-w-[75%] mx-auto">
              <Image
                src={productImages[selectedImage]}
                alt="Aiyu Swimsuit"
                width={450}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-2 justify-center image-gallery">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-16 h-20 md:w-20 md:h-24 bg-gray-100 rounded-lg overflow-hidden border-2 transition-all touch-target ${
                    selectedImage === index
                      ? "border-[#CA2128] ring-2 ring-[#CA2128]/20"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Aiyu Swimsuit ${index + 1}`}
                    width={80}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h1
              className="text-xl md:text-2xl font-medium tracking-wide"
              style={{ color: "#CA2128" }}
            >
              THE AIYU TANKINI
            </h1>

            <div className="flex items-center gap-3">
              {pricing.isLoading ? (
                <div className="text-xl text-gray-400">Loading price...</div>
              ) : pricing.isEndOfSeasonSale ? (
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-gray-500 line-through">
                      ${pricing.regularPrice.toFixed(2)}
                    </span>
                    <span className="bg-[#CA2128] text-white px-2 py-1 text-xs rounded font-medium">
                      END OF SEASON SALE
                    </span>
                  </div>
<<<<<<< Updated upstream
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "#CA2128" }}
                  >
=======
                  <p className="text-2xl font-bold" style={{ color: "#CA2128" }}>
>>>>>>> Stashed changes
                    ${pricing.endOfSeasonPrice.toFixed(2)}
                  </p>
                </div>
              ) : pricing.isSaleActive ? (
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-gray-500 line-through">
                      ${pricing.regularPrice.toFixed(2)}
                    </span>
                    <span className="bg-[#CA2128] text-white px-2 py-1 text-xs rounded font-medium">
                      LABOR DAY SALE
                    </span>
                  </div>
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "#CA2128" }}
                  >
                    ${pricing.salePrice.toFixed(2)}
                  </p>
                </div>
              ) : (
                <p
                  className="text-xl font-semibold"
                  style={{ color: "#CA2128" }}
                >
                  ${pricing.regularPrice.toFixed(2)}
                </p>
              )}
            </div>

            <div className="space-y-4 mobile-form-space">
              <div className="flex justify-between items-center">
                <Link
                  href="/sizing-guide"
                  className="text-sm text-[#CA2128] hover:text-red-700 flex items-center gap-1 transition-colors"
                >
                  Size Guide <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">
                  Top Size *
                </label>
                <Select
                  value={selectedTopSize}
                  onValueChange={setSelectedTopSize}
                  disabled={inventoryLoading}
                >
                  <SelectTrigger className="w-full border-gray-300 rounded-none h-12 mobile-input">
                    <SelectValue
                      placeholder={
                        inventoryLoading
                          ? "Loading sizes..."
                          : "Select top size"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(inventory.tops).map(([size, stock]) => (
                      <SelectItem
                        key={size}
                        value={size.toLowerCase()}
                        disabled={stock === 0}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{size}</span>
                          {stock === 0 ? (
                            <span className="text-gray-500 ml-4">
                              (Out of Stock)
                            </span>
                          ) : lowStockTopSizes.includes(size) ? (
                            <span className="text-red-500 font-medium ml-4">
                              Only a few left!
                            </span>
                          ) : null}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">
                  Bottom Size *
                </label>
                <Select
                  value={selectedBottomSize}
                  onValueChange={setSelectedBottomSize}
                  disabled={inventoryLoading}
                >
                  <SelectTrigger className="w-full border-gray-300 rounded-none h-12 mobile-input">
                    <SelectValue
                      placeholder={
                        inventoryLoading
                          ? "Loading sizes..."
                          : "Select bottom size"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(inventory.bottoms).map(([size, stock]) => (
                      <SelectItem
                        key={size}
                        value={size.toLowerCase()}
                        disabled={stock === 0}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{size}</span>
                          {stock === 0 ? (
                            <span className="text-gray-500 ml-4">
                              (Out of Stock)
                            </span>
                          ) : lowStockBottomSizes.includes(size) ? (
                            <span className="text-red-500 font-medium ml-4">
                              Only a few left!
                            </span>
                          ) : null}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(!selectedTopSize || !selectedBottomSize) && (
                <p className="text-sm text-gray-500">
                  Please select both top and bottom sizes to continue
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Quantity
              </label>
              <Select
                value={quantity.toString()}
                onValueChange={(value) => setQuantity(parseInt(value))}
                disabled={inventoryLoading}
              >
                <SelectTrigger className="w-full border-gray-300 rounded-none h-12 mobile-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {getAvailableQuantityOptions().map((option) => (
                    <SelectItem key={option} value={option.toString()}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                className={`w-full h-12 rounded-full font-medium tracking-wide transition-all mobile-button ${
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

            {addedToCart && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="text-center flex-1">
                    <p className="text-sm text-green-600 font-medium mb-2">
                      Item added to cart successfully!
                    </p>
                    <Link
                      href="/checkout"
                      className="text-sm text-[#CA2128] hover:text-red-700 underline"
                    >
                      View Cart
                    </Link>
                  </div>
                  <button
                    onClick={handleDismissMessage}
                    className="text-gray-400 hover:text-gray-600 ml-2"
                  >
                    ×
                  </button>
                </div>

                <div className="border-t border-green-200 pt-4">
                  <div className="text-center mb-3">
                    <p className="text-sm text-gray-700 font-medium mb-1">
                      Get 10% Off Your First Order!
                    </p>
                    <p className="text-xs text-gray-600">
                      Join our email list and get 10% off your first order as a
                      thank-you! Enter code at checkout.
                    </p>
                  </div>

                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="text-sm"
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2"
                    >
                      {isSubmitting ? "Subscribing..." : "Get My 10% Off"}
                    </Button>
                  </form>

                  {subscribeMessage && (
                    <div
                      className={`mt-2 text-xs text-center ${
                        isSubscribeError ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {subscribeMessage}
                    </div>
                  )}
                </div>
              </div>
            )}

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
                    <p className="mb-4">
                      Classic, effortless, essential. Our Aiyu Tankini is made
                      from luxuriously soft Italian fabric that hugs just right,
                      and holds up wear after wear. With fast-drying technology,
                      this tankini top features a flattering square neckline,
                      built-in underwire for support, and a no-dig, seamless fit
                      that smooths and stays put. Minimal, timeless, and made to
                      last &mdash; it&apos;s the black swimsuit you&apos;ll
                      reach for again and again.
                    </p>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-800 mb-3">
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Seamless & double lined
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Adjustable straps
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Fast drying
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Recycled fabric
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Buttery soft & stretchy
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Longline for comfortable coverage
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Durable and breathable fabric
                        </div>
                        <div className="flex items-center">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Built-in underwire for natural lift
                        </div>
                        <div className="flex items-center md:col-span-2">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                          Cupless design
                        </div>
                      </div>
                    </div>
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
                    We want you to love your Aiyu suit and feel confident and
                    comfortable in it! If something&apos;s not quite right, we
                    offer a 14-day refund policy. Visit our FAQ page for full
                    details on{" "}
                    <Link
                      href="/faq?section=returns#returns-exchanges"
                      className="text-[#CA2128] hover:text-red-700 underline font-medium"
                    >
                      Returns & Exchanges
                    </Link>
                    .
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#8B0000] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Feedback from Our First Wearers
            </h2>
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors underline"
            >
              Write a Review
            </Link>
          </div>

          <div className="relative">
            {getCurrentReviews().length > 0 && (
              <>
                <button
                  onClick={() => !isSliding && handleSlide("left")}
                  className="hidden md:block absolute -left-18 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 disabled:opacity-50"
                  aria-label="Previous reviews"
                  disabled={isSliding || currentReviewIndex === 0}
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={() => !isSliding && handleSlide("right")}
                  className="hidden md:block absolute -right-18 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 disabled:opacity-50"
                  aria-label="Next reviews"
                  disabled={
                    isSliding || currentReviewIndex >= userReviews.length - 3
                  }
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            <div
              ref={reviewsContainerRef}
              className={`transition-transform duration-350 ease-in-out ${
                isSliding
                  ? slideDirection === "left"
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {getCurrentReviews().length > 0 ? (
                  getCurrentReviews().map((review) => (
                    <div
                      key={review.id}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">
                            {review.initial}
                          </span>
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            {review.author}
                          </p>
                        </div>
                      </div>
                      <p className="text-white/90 leading-relaxed">
                        &quot;{review.text}&quot;
                      </p>
                    </div>
                  ))
                ) : reviewsLoading ? (
                  <div className="col-span-3 text-center text-white/80">
                    <p>Loading reviews...</p>
                  </div>
                ) : (
                  <div className="col-span-3 text-center text-white/80">
                    <p>No reviews yet. Be the first to write one!</p>
                    <Link
                      href="/reviews"
                      className="inline-block mt-2 text-white underline hover:text-white/80"
                    >
                      Write a Review
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {getCurrentReviews().length > 0 && (
              <>
                <div className="md:hidden flex justify-center items-center gap-4 mt-8">
                  <button
                    onClick={() => !isSliding && handleSlide("left")}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 disabled:opacity-50"
                    aria-label="Previous reviews"
                    disabled={isSliding || currentReviewIndex === 0}
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>

                  <div className="flex gap-2">
                    {Array.from({
                      length: Math.ceil(userReviews.length / 3),
                    }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentReviewIndex(i * 3)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          Math.floor(currentReviewIndex / 3) === i
                            ? "bg-[#EBB4CD]"
                            : "bg-white/30 hover:bg-white/50"
                        }`}
                        aria-label={`Go to review set ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => !isSliding && handleSlide("right")}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 disabled:opacity-50"
                    aria-label="Next reviews"
                    disabled={
                      isSliding || currentReviewIndex >= userReviews.length - 3
                    }
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </div>

                <div className="hidden md:flex justify-center mt-8 gap-2">
                  {Array.from({
                    length: Math.ceil(userReviews.length / 3),
                  }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentReviewIndex(i * 3)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        Math.floor(currentReviewIndex / 3) === i
                          ? "bg-[#EBB4CD]"
                          : "bg-white/30 hover:bg-white/50"
                      }`}
                      aria-label={`Go to review set ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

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
