"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import Image from "next/image";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/aiyu-logo.svg"
              alt="Aiyu"
              width={80}
              height={30}
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              href="/"
              className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
            >
              Home
            </Link>
            <Link
              href="/product"
              className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
            >
              About
            </Link>
            <Link
              href="/sizing-guide"
              className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
            >
              Size Guide
            </Link>
            <Link
              href="/contact"
              className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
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
                className="text-red-600 hover:text-red-700"
              >
                <User className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/product">
              <Button
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700"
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
              className="text-red-600"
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
          <div className="md:hidden border-t border-red-100 py-6">
            <div className="flex flex-col space-y-6">
              <Link
                href="/"
                className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/product"
                className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/sizing-guide"
                className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Size Guide
              </Link>
              <Link
                href="/contact"
                className="text-red-600 hover:text-red-700 transition-colors font-medium tracking-wide uppercase text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="flex items-center space-x-4 pt-4">
                <Link href="/admin/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Log In
                  </Button>
                </Link>
                <Link href="/product" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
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
