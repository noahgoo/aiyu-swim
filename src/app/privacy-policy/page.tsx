import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif mb-4" style={{ color: "#CA2128" }}>
            Privacy Policy
          </h1>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              1. Information We Collect
            </h2>
            <p className="mb-4">
              We collect information you provide directly to us, such as when
              you:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Create an account or place an order</li>
              <li>Sign up for our email newsletter</li>
              <li>Contact us for customer support</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p className="mb-4">
              This information may include your name, email address, shipping
              address, phone number, and payment information.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              2. How We Use Your Information
            </h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations and updates</li>
              <li>Provide customer support</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              3. Information Sharing
            </h2>
            <p className="mb-4">
              We do not sell, trade, or otherwise transfer your personal
              information to third parties except as described in this policy:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                <strong>Payment Processors:</strong> We share payment
                information with Stripe to process payments
              </li>
              <li>
                <strong>Shipping Partners:</strong> We share shipping
                information with delivery services
              </li>
              <li>
                <strong>Email Services:</strong> We use Resend to send order
                confirmations and marketing emails
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose information
                if required by law
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              4. Cookies and Tracking
            </h2>
            <p className="mb-4">We use cookies and similar technologies to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Remember your preferences and shopping cart</li>
              <li>Analyze website traffic and usage</li>
              <li>Improve our website performance</li>
              <li>Provide personalized content</li>
            </ul>
            <p className="mb-4">
              You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              5. Data Security
            </h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your
              personal information, including:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>SSL encryption for all data transmission</li>
              <li>Secure payment processing through Stripe</li>
              <li>Regular security assessments</li>
              <li>Limited access to personal information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              6. Your Rights
            </h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt out of marketing communications</li>
              <li>Lodge a complaint with supervisory authorities</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              7. Contact Us
            </h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy, please contact us
              at:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="mb-2">
                <strong>Email:</strong> hello@aiyuswim.com
              </p>
              <p className="mb-2">
                <strong>Address:</strong> [Your Business Address]
              </p>
            </div>
          </section>

          <div className="border-t border-gray-200 pt-8 mt-12">
            <Link
              href="/"
              className="text-[#CA2128] hover:text-red-700 underline"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
