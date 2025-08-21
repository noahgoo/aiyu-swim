"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShoppingBag, CreditCard, Truck, X } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getCart, removeFromCart, Cart } from "@/lib/cart";
import { validatePromoCode } from "@/lib/pricing";
import OrderConfirmationModal from "@/components/order-confirmation-modal";


const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

function CheckoutContent() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 }); // Initialize with empty cart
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
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromoCodes, setAppliedPromoCodes] = useState<string[]>([]);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  useEffect(() => {
    setCart(getCart()); // Load cart from localStorage after hydration
  }, []);

  const handleRemoveFromCart = (itemId: string) => {
    removeFromCart(itemId);
    const updatedCart = getCart();
    setCart(updatedCart);

    // Recalculate discount with updated cart
    if (appliedPromoCodes.length > 0) {
      let totalDiscount = 0;
      for (const code of appliedPromoCodes) {
        const validation = validatePromoCode(code);
        if (validation.isValid) {
          totalDiscount += updatedCart.total * validation.discount;
        }
      }
      setDiscount(totalDiscount);
    }

    window.dispatchEvent(new CustomEvent("cartUpdated"));
  };

  const handleInputChange = (field: keyof typeof orderData, value: string) => {
    setOrderData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleApplyPromo = () => {
    const newCode = promoCode.trim().toUpperCase();
    if (!newCode) {
      setPromoError("Please enter a promo code");
      return;
    }

    // Check if code is already applied
    if (appliedPromoCodes.includes(newCode)) {
      setPromoError("This promo code is already applied");
      return;
    }

    // Validate the new code using our validation function
    const validation = validatePromoCode(newCode);
    if (validation.isValid) {
      const newAppliedCodes = [...appliedPromoCodes, newCode];
      setAppliedPromoCodes(newAppliedCodes);

      // Calculate total discount from all applied codes
      let totalDiscount = 0;
      for (const code of newAppliedCodes) {
        const codeValidation = validatePromoCode(code);
        if (codeValidation.isValid) {
          totalDiscount += cart.total * codeValidation.discount;
        }
      }

      setDiscount(totalDiscount);
      setPromoError("");
      setPromoCode(""); // Clear input after successful application
      
      // Track affiliate code applications with Vercel Analytics
      if (validation.type === 'affiliate') {
        console.log('Affiliate discount applied:', newCode);
        
        // Track with Vercel Analytics
        if (typeof window !== 'undefined' && window.va) {
          window.va('track', 'Affiliate Code Applied', {
            code: newCode,
            discount_amount: cart.total * validation.discount,
            cart_value: cart.total,
          });
        }
      }
    } else {
      setPromoError("Invalid promo code");
    }
  };

  const handleRemovePromoCode = (codeToRemove: string) => {
    const newAppliedCodes = appliedPromoCodes.filter(
      (code) => code !== codeToRemove
    );
    setAppliedPromoCodes(newAppliedCodes);

    // Recalculate discount using validation function
    let totalDiscount = 0;
    for (const code of newAppliedCodes) {
      const validation = validatePromoCode(code);
      if (validation.isValid) {
        totalDiscount += cart.total * validation.discount;
      }
    }

    setDiscount(totalDiscount);
    setPromoError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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

    if (cart.items.length === 0) {
      alert("Your cart is empty");
      return;
    }

    // Show confirmation modal instead of proceeding directly to payment
    setShowConfirmationModal(true);
  };

  const handleConfirmOrder = async () => {
    const completeOrder = {
      ...orderData,
      items: cart.items,
      total: cart.total - discount,
      promoCodes: appliedPromoCodes, // Include promo codes for server validation
      orderNumber: `AIYU-${Date.now().toString().slice(-6)}`,
      orderDate: new Date().toLocaleDateString(),
    };

    sessionStorage.setItem("orderData", JSON.stringify(completeOrder));

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderData: completeOrder }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Checkout error:", data.error);
        alert(
          data.error ||
            "There was an error processing your payment. Please try again."
        );
        return;
      }

      const { sessionId } = data;
      console.log("Received sessionId:", sessionId);

      if (!sessionId) {
        alert("No session ID received. Please try again.");
        return;
      }

      const stripe = await stripePromise;
      console.log("Stripe object after loading:", stripe);
      if (stripe) {
        await stripe.redirectToCheckout({ sessionId });
      } else {
        alert("Stripe failed to load. Please refresh the page and try again.");
      }
    } catch (error) {
      console.error("Error creating Stripe session:", error);
      alert("There was an error processing your payment. Please try again.");
    }
  };

  const handleEditOrder = () => {
    setShowConfirmationModal(false);
    // Focus could be added here if needed to scroll to top of form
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
        </div>

        <div
          className={`grid grid-cols-1 ${cart.items.length > 0 ? "lg:grid-cols-2" : "lg:grid-cols-1 justify-items-center"} gap-12`}
        >
          {/* Order Summary */}
          <Card
            className={`bg-white/80 backdrop-blur-sm border-red-100 h-fit ${cart.items.length === 0 ? "w-full mx-auto" : ""}`}
          >
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Product List */}
              {cart.items.length > 0 ? (
                cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-medium text-red-600">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        Top: {item.topSize.toUpperCase()}, Bottom:{" "}
                        {item.bottomSize.toUpperCase()}
                      </p>
                      <p className="text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="font-semibold text-red-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-xs text-gray-500 hover:text-red-600 mt-1"
                      >
                        <X className="w-4 h-4 inline-block mr-1" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">
                  Your cart is empty.
                </p>
              )}

              {cart.items.length > 0 && (
                <>
                  {/* Pricing Breakdown */}
                  <div className="space-y-3 pt-4 border-t border-red-100">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">
                        ${cart.total.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="text-gray-900">Free</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Promo Code</span>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="border border-red-200 rounded px-2 py-1 text-sm focus:outline-none focus:border-red-400"
                          placeholder="Enter code"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                    {promoError && (
                      <div className="text-xs text-red-600 text-right pb-2">
                        {promoError}
                      </div>
                    )}
                    {appliedPromoCodes.length > 0 && (
                      <div className="space-y-2 pb-2">
                        {appliedPromoCodes.map((code) => (
                          <div
                            key={code}
                            className="flex justify-between items-center text-sm"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-green-600">✓ {code}</span>
                              <button
                                type="button"
                                onClick={() => handleRemovePromoCode(code)}
                                className="text-red-500 hover:text-red-700 text-xs"
                              >
                                Remove
                              </button>
                            </div>
                            <span className="text-green-600">
                              - $
                              {(() => {
                                const validation = validatePromoCode(code);
                                return (cart.total * validation.discount).toFixed(2);
                              })()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-green-600 font-medium">
                        <span>Total Promo Discount</span>
                        <span>- ${discount.toFixed(2)}</span>
                      </div>
                    )}
                    {/* <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="text-gray-900">Handled at checkout</span>
                    </div> */}
                    <div className="flex justify-between text-lg font-semibold pt-3 border-t border-red-100">
                      <span className="text-red-600">Total</span>
                      <span className="text-red-600">
                        ${(cart.total - discount).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 pt-4 border-t border-red-100">
                    <div className="flex items-center text-sm text-gray-600">
                      <Truck className="w-4 h-4 mr-2 text-red-600" />
                      Free shipping on all US orders!
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <ShoppingBag className="w-4 h-4 mr-2 text-red-600" />
                      Free 14 day exchanges
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Customer Information */}
          {cart.items.length > 0 ? (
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
                    <h3 className="text-lg font-medium text-red-600">
                      Contact
                    </h3>
                    <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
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
                    <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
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
                      <div className="flex flex-col space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input
                          id="country"
                          value={orderData.country}
                          onChange={(e) =>
                            handleInputChange("country", e.target.value)
                          }
                          className="border-red-200 focus:border-red-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-4 text-lg tracking-wider"
                  >
                    Proceed to Payment
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : null}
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

      {/* Order Confirmation Modal */}
      <OrderConfirmationModal
        isOpen={showConfirmationModal}
        onClose={() => setShowConfirmationModal(false)}
        onEdit={handleEditOrder}
        onConfirm={handleConfirmOrder}
        orderData={orderData}
        cartItems={cart.items}
        subtotal={cart.total}
        discount={discount}
        total={cart.total - discount}
        promoCodes={appliedPromoCodes}
      />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <Elements stripe={stripePromise}>
        <CheckoutContent />
      </Elements>
    </Suspense>
  );
}
