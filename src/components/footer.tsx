import Link from "next/link";
import { Heart } from "lucide-react";
import AiyuLogo from "./aiyu-logo";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <AiyuLogo variant="red" size="lg" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium swimwear designed for the perfect human - you. Celebrating
              self-love, confidence, and authentic beauty.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              Shop
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/product"
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  The Angel Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/sizing-guide"
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              About
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:hello@aiyu.com"
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  hello@aiyu.com
                </a>
              </li>
              <li>
                <span className="text-gray-400">Response within 24 hours</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024{" "}
            <AiyuLogo
              variant="red"
              size="sm"
              className="inline-block align-middle mx-1"
            />
            . All rights reserved.
          </p>
          <div className="flex items-center mt-4 sm:mt-0">
            <Heart className="w-4 h-4 text-red-600 mr-2" />
            <span className="text-gray-400 text-sm">
              Made with love for perfect humans
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
