"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import AiyuLogo from "./aiyu-logo";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <AiyuLogo variant="red" size="lg" />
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
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/admin/login">
              <Button
                variant="ghost"
                size="sm"
                className="hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                <User className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/product">
              <Button
                variant="ghost"
                size="sm"
                className="hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                <ShoppingBag className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:opacity-80 transition-opacity"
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
            className="md:hidden py-6"
            style={{ borderTopColor: "#FACCCF", borderTopWidth: "1px" }}
          >
            <div className="flex flex-col space-y-6">
              <Link
                href="/"
                className="transition-colors font-medium tracking-wide uppercase text-sm hover:opacity-80"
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
              <div className="flex items-center space-x-4 pt-4">
                <Link href="/admin/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:opacity-80 transition-opacity"
                    style={{ color: "#CA2128" }}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Log In
                  </Button>
                </Link>
                <Link href="/product" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:opacity-80 transition-opacity"
                    style={{ color: "#CA2128" }}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Shop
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
