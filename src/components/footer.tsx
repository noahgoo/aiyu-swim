import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#FACCCF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Row - Angel + Text, Navigation Links, Large Logo */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-12">
          {/* Left - Angel + Text */}
          <div className="lg:col-span-2 flex items-center space-x-4">
            <div className="w-24 h-24 flex-shrink-0">
              <Image
                src="/aiyulogo-09_edited.png"
                alt="Angel illustration"
                width={96}
                height={96}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3
                className="text-2xl md:text-3xl font-serif leading-tight"
                style={{ color: "#CA2128" }}
              >
                Our emails are cute, too.
              </h3>
            </div>
          </div>

          {/* Center - Navigation Links */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-1 text-center">
            <div className="space-y-2">
              <Link
                href="/product"
                className="block font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Shop All
              </Link>
              <Link
                href="/about"
                className="block hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                About
              </Link>
            </div>
            <div className="space-y-2">
              <Link
                href="/contact"
                className="block hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Email Us
              </Link>
              <Link
                href="/faq"
                className="block font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                FAQ & Shipping
              </Link>
              {/* <p
                className="cursor-pointer hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                Terms of Use
              </p> */}
              {/* <p
                className="cursor-pointer hover:opacity-80 transition-opacity"
                style={{ color: "#CA2128" }}
              >
                My Account
              </p> */}
            </div>
          </div>

          {/* Right - Large Aiyu Logo */}
          <div className="lg:col-span-1 flex justify-center items-center">
            <Image
              src="/aiyulogo-12.png"
              alt="Aiyu Logo"
              width={200}
              height={200}
              className="h-50 w-auto object-contain"
            />
          </div>
        </div>

        {/* Bottom Row - Email Input and Subscribe Button */}
        <div className="flex justify-center items-center gap-4">
          {/* Email Input */}
          <Input
            type="email"
            placeholder="Enter your e-mail"
            className="w-full max-w-xs bg-transparent border-b-2 border-t-0 border-l-0 border-r-0 rounded-none px-0 py-2 focus:ring-0"
            style={{
              borderBottomColor: "#CA2128",
              color: "#CA2128",
            }}
          />

          {/* Subscribe Button */}
          <Button
            className="px-8 py-3 rounded-full font-semibold text-white shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 border-0"
            style={{
              backgroundColor: "#CA2128",
            }}
          >
            Subscribe Now
          </Button>
        </div>
      </div>
    </footer>
  );
}
