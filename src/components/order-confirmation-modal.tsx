"use client";

import { X, CreditCard, Truck, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CartItem } from "@/lib/cart";

interface OrderData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onConfirm: () => void;
  orderData: OrderData;
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCodes?: string[];
}

export default function OrderConfirmationModal({
  isOpen,
  onClose,
  onEdit,
  onConfirm,
  orderData,
  cartItems,
  subtotal,
  discount,
  total,
  promoCodes,
}: OrderConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-red-100">
          <h2 className="text-2xl font-medium text-red-600">
            Please Review Your Information
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Customer Information */}
            <Card className="bg-white border-red-100">
              <CardHeader>
                <CardTitle className="flex items-center text-red-600">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600">Contact</h3>
                  <div className="p-3 bg-red-50 rounded-lg">
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="font-medium text-gray-900">
                      {orderData.email}
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600">Name</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-sm text-gray-600">First Name</p>
                      <p className="font-medium text-gray-900">
                        {orderData.firstName}
                      </p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-sm text-gray-600">Last Name</p>
                      <p className="font-medium text-gray-900">
                        {orderData.lastName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-red-600 flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    Shipping Address
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-sm text-gray-600">Street Address</p>
                      <p className="font-medium text-gray-900">
                        {orderData.address}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-gray-600">City</p>
                        <p className="font-medium text-gray-900">
                          {orderData.city}
                        </p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-gray-600">State</p>
                        <p className="font-medium text-gray-900">
                          {orderData.state}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-gray-600">ZIP Code</p>
                        <p className="font-medium text-gray-900">
                          {orderData.zipCode}
                        </p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-gray-600">Country</p>
                        <p className="font-medium text-gray-900">
                          {orderData.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="bg-white border-red-100">
              <CardHeader>
                <CardTitle className="flex items-center text-red-600">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Product List */}
                {cartItems.map((item) => (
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
                    </div>
                  </div>
                ))}

                {/* Pricing Breakdown */}
                <div className="space-y-3 pt-4 border-t border-red-100">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">Free</span>
                  </div>
                  {discount > 0 && promoCodes && promoCodes.length > 0 && (
                    <div className="space-y-2">
                      {promoCodes.map((code) => (
                        <div
                          key={code}
                          className="flex justify-between text-sm text-green-600"
                        >
                          <span>Promo Discount ({code})</span>
                          <span>
                            - $
                            {(code === "AIYUGIRL10"
                              ? subtotal * 0.1
                              : subtotal * 0.3
                            ).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm text-green-600 font-medium">
                        <span>Total Promo Discount</span>
                        <span>- ${discount.toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold pt-3 border-t border-red-100">
                    <span className="text-red-600">Total</span>
                    <span className="text-red-600">${total.toFixed(2)}</span>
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
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-8 pt-6 border-t border-red-100">
            <Button
              onClick={onEdit}
              variant="outline"
              size="lg"
              className="flex-1 border-red-200 text-red-600 hover:bg-red-50 rounded-full py-4 text-lg tracking-wider"
            >
              Edit Information
            </Button>
            <Button
              onClick={onConfirm}
              size="lg"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-full py-4 text-lg tracking-wider"
            >
              Information is Correct
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
