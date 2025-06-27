import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-red-50 border-t border-red-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-serif text-red-600 mb-4 tracking-wider">
              aiyu
            </div>
            <p className="text-red-700/80 mb-4">
              Premium swimwear designed for the perfect human. Made with
              sustainable materials and timeless style.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-red-600 mb-4 tracking-wider uppercase text-sm">
              Quick Links
            </h3>
            <div className="space-y-2">
              <Link
                href="/product"
                className="block text-red-700/80 hover:text-red-600 transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="block text-red-700/80 hover:text-red-600 transition-colors"
              >
                About
              </Link>
              <Link
                href="/sizing-guide"
                className="block text-red-700/80 hover:text-red-600 transition-colors"
              >
                Size Guide
              </Link>
              <Link
                href="/contact"
                className="block text-red-700/80 hover:text-red-600 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-red-600 mb-4 tracking-wider uppercase text-sm">
              Support
            </h3>
            <div className="space-y-2">
              <p className="text-red-700/80">
                Free shipping on orders over $75
              </p>
              <p className="text-red-700/80">30-day returns</p>
              <p className="text-red-700/80">
                Customer service: hello@aiyu.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-red-200 mt-8 pt-8 text-center text-red-700/80">
          <p>&copy; 2024 Aiyu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
