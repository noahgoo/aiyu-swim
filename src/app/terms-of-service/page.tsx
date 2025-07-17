import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif mb-4" style={{ color: "#CA2128" }}>
            Terms of Service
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
              1. Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing and using Aiyu LLC&apos;s website and services, you
              accept and agree to be bound by the terms and provision of this
              agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              2. Use License
            </h2>
            <p className="mb-4">
              Permission is granted to temporarily download one copy of the
              materials (information or software) on Aiyu LLC&apos;s website for
              personal, non-commercial transitory viewing only.
            </p>
            <p className="mb-4">
              This is the grant of a license, not a transfer of title, and under
              this license you may not:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Modify or copy the materials</li>
              <li>
                Use the materials for any commercial purpose or for any public
                display
              </li>
              <li>
                Attempt to reverse engineer any software contained on the
                website
              </li>
              <li>
                Remove any copyright or other proprietary notations from the
                materials
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              3. Product Information
            </h2>
            <p className="mb-4">
              We strive to display our products as accurately as possible.
              However, we do not warrant that product descriptions, colors,
              information, or other content available on the site is accurate,
              complete, reliable, current, or error-free.
            </p>
            <p className="mb-4">
              Product images are for illustrative purposes only. Actual products
              may vary slightly from images shown.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              4. Pricing and Payment
            </h2>
            <p className="mb-4">
              All prices are shown in USD and are subject to change without
              notice. We reserve the right to modify or discontinue any product
              at any time.
            </p>
            <p className="mb-4">
              Payment is processed securely through Stripe. By placing an order,
              you authorize us to charge your payment method for the total
              amount of your order.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              5. Shipping and Delivery
            </h2>
            <p className="mb-4">
              We offer free shipping on all US orders. Delivery times are
              estimates only and may vary based on location and shipping method.
            </p>
            <p className="mb-4">
              Risk of loss and title for items purchased pass to you upon
              delivery of the items to the carrier.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              6. Returns and Refunds
            </h2>
            <p className="mb-4">
              We offer a 14-day return policy for unworn items in original
              condition. Return shipping costs are the responsibility of the
              customer unless the item is defective.
            </p>
            <p className="mb-4">
              Refunds will be processed within 5-7 business days of receiving
              the returned item.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              7. User Accounts
            </h2>
            <p className="mb-4">
              You are responsible for maintaining the confidentiality of your
              account information and for all activities that occur under your
              account.
            </p>
            <p className="mb-4">
              You must notify us immediately of any unauthorized use of your
              account or any other breach of security.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              8. Prohibited Uses
            </h2>
            <p className="mb-4">You may not use our website:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>For any unlawful purpose</li>
              <li>To solicit others to perform unlawful acts</li>
              <li>
                To violate any international, federal, or state regulations
              </li>
              <li>
                To infringe upon or violate our intellectual property rights
              </li>
              <li>To harass, abuse, insult, harm, defame, or discriminate</li>
              <li>To submit false or misleading information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              9. Limitation of Liability
            </h2>
            <p className="mb-4">
              In no event shall Aiyu LLC or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on our website.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              10. Governing Law
            </h2>
            <p className="mb-4">
              These terms and conditions are governed by and construed in
              accordance with the laws of [Your State/Country] and you
              irrevocably submit to the exclusive jurisdiction of the courts in
              that location.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              11. Changes to Terms
            </h2>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. Changes
              will be effective immediately upon posting on the website. Your
              continued use of the website constitutes acceptance of the
              modified terms.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: "#CA2128" }}
            >
              12. Contact Information
            </h2>
            <p className="mb-4">
              If you have any questions about these Terms of Service, please
              contact us at:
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
