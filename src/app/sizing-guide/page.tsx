import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SizingGuidePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-red-50 border-b border-red-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/product"
            className="flex items-center text-red-600 hover:text-red-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Product
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-lancelot mb-6"
            style={{ color: "#CA2128" }}
          >
            Size Guide
          </h1>
          <p className="text-xl text-gray-700">
            Find your perfect fit with our comprehensive sizing guide.
          </p>
        </div>

        {/* Size Chart */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-red-600 mb-6">
            Aiyu Size Chart
          </h2>
          <table className="w-full border-collapse border border-red-200 rounded-lg">
            <thead>
              <tr className="bg-red-50">
                <th className="border border-red-200 px-4 py-3 text-left font-medium text-red-600">
                  Size
                </th>
                <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                  Bust (in)
                </th>
                <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                  Waist (in)
                </th>
                <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                  Hips (in)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-red-200 px-4 py-3 font-medium text-center">
                  XS
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  30-32&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  23.5-25.5&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  33-35&quot;
                </td>
              </tr>
              <tr className="bg-red-25">
                <td className="border border-red-200 px-4 py-3 font-medium text-center">
                  S
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  32.5-34.5&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  26-27.5&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  35-36.5&quot;
                </td>
              </tr>
              <tr>
                <td className="border border-red-200 px-4 py-3 font-medium text-center">
                  M
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  34.5-36&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  28-29.5&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  37-38.5&quot;
                </td>
              </tr>
              <tr className="bg-red-25">
                <td className="border border-red-200 px-4 py-3 font-medium text-center">
                  L
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  36.5-38&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  30-31.5&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  39-40.5&quot;
                </td>
              </tr>
              {/* <tr>
                <td className="border border-red-200 px-4 py-3 font-medium text-center">
                  XL
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  38.5-41&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  32-34&quot;
                </td>
                <td className="border border-red-200 px-4 py-3 text-center">
                  41-42.5&quot;
                </td>
              </tr> */}
            </tbody>
          </table>
        </div>

        {/* How to Measure */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-red-600 mb-6">
            How to Measure
          </h2>
          <div className="bg-red-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Bust</h3>
                <p className="text-gray-700">
                  Measure under the arms, around the fullest part of the bust,
                  keeping the tape measure comfortably loose.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">Waist</h3>
                <p className="text-gray-700">
                  Measure around the waist (the narrowest point, at or just
                  above the belly button).
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">Hip</h3>
                <p className="text-gray-700">
                  Stand with heels together &amp; measure around the fullest
                  part of the hips.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Care Instructions */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-red-600 mb-6">
            Care Instructions
          </h2>
          <div className="bg-red-50 rounded-lg p-6">
            <p className="text-gray-700 mb-6">
              To keep your Aiyu swimsuit looking its best for seasons to come,
              we recommend the following care:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Rinse after each wear
                </h3>
                <p className="text-gray-700">
                  Gently rinse with cold water after swimming to remove salt,
                  chlorine, and sunscreen.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Lay flat to dry
                </h3>
                <p className="text-gray-700">
                  Do not wring out your swimsuit. Instead, gently press out
                  excess water and lay flat in the shade to dry. Avoid direct
                  sunlight or tumble drying, which can damage the fabric over
                  time.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Hand wash only
                </h3>
                <p className="text-gray-700">
                  Wash with mild soap in cold water. Avoid bleach, harsh
                  detergents, or fabric softeners.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Avoid rough surfaces
                </h3>
                <p className="text-gray-700">
                  Sitting on rough pool edges or decks can cause
                  snagging&mdash;always use a towel to protect your suit.
                </p>
              </div>
            </div>
            <p className="text-gray-700 mt-6 text-center font-medium">
              Aiyu suits are made with high-quality, long-lasting materials.
              With care, they&apos;re ensured to stay beautiful season after
              season.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="text-center mt-12">
          <p className="text-gray-700 mb-4">
            Still have questions about sizing?
          </p>
          <Link
            href="/contact"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-medium hover:bg-red-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
      {/* Fixed Logo Icon - Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50">
        <Image
          src="/aiyulogo-13.png"
          alt="Aiyu Logo"
          width={64}
          height={64}
          className="w-16 h-16 object-contain"
        />
      </div>
    </div>
  );
}
