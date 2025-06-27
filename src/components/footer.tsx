import Link from "next/link";
import { Heart, Instagram, Play, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AiyuLogo from "./aiyu-logo";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-200 to-pink-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-12 mb-12">
          {/* Left side - Angel graphic and text */}
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 text-red-600">
              <Heart className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-serif text-red-600 mb-2">
                Our emails are cute, too.
              </h3>
            </div>
          </div>

          {/* Right side - Email signup */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Input
              type="email"
              placeholder="Enter your e-mail"
              className="w-full sm:w-80 bg-white/90 border-red-200 focus:border-red-400 text-gray-800 placeholder:text-gray-500"
            />
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-md whitespace-nowrap">
              Subscribe Now
            </Button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <Link
              href="/product"
              className="block text-red-600 hover:text-red-700 font-medium"
            >
              Shop All
            </Link>
            <Link
              href="/about"
              className="block text-red-600 hover:text-red-700"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-red-600 hover:text-red-700"
            >
              Email Us
            </Link>
          </div>
          <div className="space-y-2">
            <Link
              href="/sizing-guide"
              className="block text-red-600 hover:text-red-700 font-medium"
            >
              FAQ & Shipping
            </Link>
            <p className="text-red-600">Terms of Use</p>
            <p className="text-red-600">My Account</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-red-600">Follow Us</h4>
            <div className="flex justify-center space-x-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Instagram className="w-4 h-4 text-red-600" />
              </div>
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-red-600" />
              </div>
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Youtube className="w-4 h-4 text-red-600" />
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <AiyuLogo variant="red" size="2xl" />
          </div>
        </div>
      </div>
    </footer>
  );
}
