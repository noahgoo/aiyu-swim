"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, X, ShoppingCart } from "lucide-react";
import AiyuLogo from "./aiyu-logo";
import { getCartItemCount } from "@/lib/cart";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  const updateCartCount = () => {
    const count = getCartItemCount();
    setCartItemCount(count);
  };

  useEffect(() => {
    // This ensures we're on the client side and prevents hydration mismatch
    setIsClient(true);

    // Load initial cart count
    updateCartCount();

    // Listen for cart updates
    const handleCartUpdate = () => {
      updateCartCount();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    // Cleanup event listener
    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <AiyuLogo variant="red" size="md" className="md:hidden" />
            <AiyuLogo variant="red" size="lg" className="hidden md:block" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              href="/"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              Home
            </Link>
            <Link
              href="/product"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              About
            </Link>
            <Link
              href="/sizing-guide"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              Size Guide
            </Link>
            <Link
              href="/contact"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              Contact
            </Link>
            <Link
              href="/faq"
              className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
              style={{ color: "#CA2128" }}
            >
              FAQ
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* <Link href="/admin/login">
              <Button
                variant="ghost"
                size="sm"
                className="hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                <User className="w-4 h-4" />
              </Button>
            </Link> */}
            <Link href="/checkout">
              <Button
                variant="ghost"
                size="sm"
                className="hover:opacity-80 transition-opacity relative"
                style={{ color: "#CA2128" }}
              >
                <ShoppingCart className="w-4 h-4" />
                {isClient && cartItemCount > 0 && (
                  <Badge
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: "#CA2128" }}
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:opacity-80 transition-opacity touch-target p-2"
              style={{ color: "#CA2128" }}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="md:hidden py-4 mobile-padding"
            style={{ borderTopColor: "#FACCCF", borderTopWidth: "1px" }}
          >
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80 mobile-nav-item touch-target"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/product"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/sizing-guide"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Size Guide
              </Link>
              <Link
                href="/contact"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/faq"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
                style={{ color: "#CA2128" }}
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </Link>

              <div className="flex items-center space-x-4 pt-4">
                {/* <Link href="/admin/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:opacity-80 transition-opacity"
                    style={{ color: "#CA2128" }}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Log In
                  </Button>
                </Link> */}
                <Link href="/checkout" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:opacity-80 transition-opacity relative"
                    style={{ color: "#CA2128" }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Cart
                    {isClient && cartItemCount > 0 && (
                      <Badge
                        className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: "#CA2128" }}
                      >
                        {cartItemCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
