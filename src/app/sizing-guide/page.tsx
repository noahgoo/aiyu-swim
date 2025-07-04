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
            className="text-4xl md:text-5xl font-serif mb-6"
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
          <h2 className="text-2xl font-medium text-red-600 mb-6">Size Chart</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-red-200 rounded-lg">
              <thead>
                <tr className="bg-red-50">
                  <th className="border border-red-200 px-4 py-3 text-left font-medium text-red-600">
                    CUP SIZE
                  </th>
                  <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                    32 / 70
                  </th>
                  <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                    34 / 75
                  </th>
                  <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                    36 / 80
                  </th>
                  <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                    38 / 85
                  </th>
                  <th className="border border-red-200 px-4 py-3 text-center font-medium text-red-600">
                    40 / 90
                  </th>
                </tr>
                <tr className="bg-red-50">
                  <th className="border border-red-200 px-4 py-2 text-left font-medium text-red-600"></th>
                  <th
                    className="border border-red-200 px-4 py-2 text-center font-medium text-red-600"
                    colSpan={5}
                  >
                    BAND SIZE (US/EU)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    A
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    S
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    S
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    M
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                </tr>
                <tr className="bg-red-25">
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    B
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    S
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    M
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    M
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                </tr>
                <tr>
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    C
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    S
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    M
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                </tr>
                <tr className="bg-red-25">
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    D
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    M
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                </tr>
                <tr>
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    DD / E
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                </tr>
                <tr className="bg-red-25">
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    DDD / F
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    L
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                </tr>
                <tr>
                  <td className="border border-red-200 px-4 py-3 font-medium text-center">
                    F / G
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    -
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                  <td className="border border-red-200 px-4 py-3 text-center">
                    XXL
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* How to Measure */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-red-600 mb-6">
            How to Measure
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Bust</h3>
              <p className="text-gray-700 mb-4">
                Measure under the arms, around the fullest part of the bust,
                keeping the tape measure comfortably loose.
              </p>

              <h3 className="font-medium text-gray-900 mb-3">Waist</h3>
              <p className="text-gray-700 mb-4">
                Measure around the waist (the narrowest point, at or just above
                the belly button).
              </p>

              <h3 className="font-medium text-gray-900 mb-3">Hip</h3>
              <p className="text-gray-700">
                Stand with heels together & measure around the fullest part of
                the hips.
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-6">
              <h3 className="font-medium text-red-600 mb-3">Fit Tips</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Use a soft measuring tape for accurate measurements</li>
                <li>• Measure over undergarments or form-fitting clothes</li>
                <li>• Have someone help you measure for best results</li>
                <li>• If between sizes, we recommend sizing up for comfort</li>
                <li>
                  • Our swimwear is designed to have a snug, supportive fit
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Fit Information */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-red-600 mb-6">
            The Angel Collection Fit
          </h2>
          <div className="bg-red-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Bikini Top Features
                </h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Adjustable straps for custom fit</li>
                  <li>• Removable padding for shape and support</li>
                  <li>• Medium coverage</li>
                  <li>• Hook closure in back</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-3">
                  Bikini Bottom Features
                </h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• High-waisted design</li>
                  <li>• Moderate coverage</li>
                  <li>• Stretchy, comfortable fit</li>
                  <li>• Flattering on all body types</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Care Instructions */}
        <div
          className="rounded-lg p-6 text-white"
          style={{ backgroundColor: "#CA2128" }}
        >
          <h2 className="text-2xl font-medium mb-4">Care Instructions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3">Washing</h3>
              <ul className="space-y-1 text-white/90">
                <li>• Hand wash in cold water</li>
                <li>• Use mild detergent</li>
                <li>• Do not bleach</li>
                <li>• Rinse thoroughly</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Drying & Storage</h3>
              <ul className="space-y-1 text-white/90">
                <li>• Lay flat to dry in shade</li>
                <li>• Do not wring or twist</li>
                <li>• Store in a cool, dry place</li>
                <li>• Avoid direct sunlight when storing</li>
              </ul>
            </div>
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
