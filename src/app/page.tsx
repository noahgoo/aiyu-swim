import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Truck, Heart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Ocean Background */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 overflow-hidden">
        {/* Background Ocean Texture */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-200/80 via-blue-300/60 to-blue-400/80"></div>

        {/* Social Icons */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 space-y-4">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Heart className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Main Logo */}
        <div className="relative z-10 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-8"></div>
            <h1 className="text-8xl md:text-9xl font-serif text-red-600 tracking-wider">
              aiyu
            </h1>
          </div>
        </div>

        {/* Logo Mark in Bottom Right */}
        <div className="absolute bottom-8 right-8 z-20">
          <div className="text-4xl font-serif text-white/80 tracking-wider">
            a;
          </div>
        </div>
      </section>

      {/* The Angel Collection Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 to-pink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-600 text-lg font-medium tracking-wider uppercase mb-4">
              AIYU'S FIRST LAUNCH:
            </p>
            <h2 className="text-5xl md:text-6xl font-serif text-red-600 mb-12">
              The Angel Collection
            </h2>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Product 1 */}
            <div className="text-center">
              <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-300 rounded-3xl mb-6 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-black/5">
                  <div className="text-slate-600">
                    <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-12 h-12 text-slate-600" />
                    </div>
                    <p className="text-lg">Black Bikini Top</p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-2 tracking-wider">
                COLOR 1
              </h3>
              <Button
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8 py-2"
              >
                ADD TO BAG - $25
              </Button>
            </div>

            {/* Product 2 */}
            <div className="text-center">
              <div className="aspect-square bg-gradient-to-br from-blue-200 to-blue-300 rounded-3xl mb-6 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-white">
                    <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-lg">Ocean Scene</p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-2 tracking-wider">
                COLOR 2
              </h3>
              <Button
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8 py-2"
              >
                ADD TO BAG - $55
              </Button>
            </div>

            {/* Product 3 */}
            <div className="text-center">
              <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-300 rounded-3xl mb-6 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-black/5">
                  <div className="text-slate-600">
                    <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-12 h-12 text-slate-600" />
                    </div>
                    <p className="text-lg">Black Bikini Set</p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-2 tracking-wider">
                COLOR 3
              </h3>
              <Button
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8 py-2"
              >
                ADD TO BAG - $32
              </Button>
            </div>
          </div>

          <div className="text-center">
            <Link href="/product">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white rounded-full px-12 py-4 text-lg tracking-wider"
              >
                SHOP NOW
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Message Section */}
      <section className="py-24 bg-red-600 relative overflow-hidden">
        {/* Background Images */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 w-64 h-80 bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl opacity-90">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-slate-600 text-center">
              <Heart className="w-16 h-16 mx-auto mb-4" />
              <p>Beach Photo</p>
            </div>
          </div>
        </div>

        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 w-64 h-80 bg-gradient-to-br from-blue-200 to-blue-400 rounded-2xl">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-white text-center">
              <Heart className="w-16 h-16 mx-auto mb-4" />
              <p>Ocean View</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
            you perfect human.
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto">
            We are Aiyu Swim. We do this & want to remind you of this & this. We
            want you to feel this way & know that you are a perfect human to us.
            &lt;3 Shop our first launch & be the angel you are.
          </p>
          <Link href="/about">
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-red-600 rounded-full px-12 py-4 text-lg tracking-wider"
            >
              LEARN MORE
            </Button>
          </Link>
        </div>
      </section>

      {/* Pre Order Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 to-pink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-red-600 mb-8">
              Pre Order Now
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Repeat product grid with different styling */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-center">
                <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl mb-6 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-slate-600">
                      <Heart className="w-16 h-16 mx-auto mb-4" />
                      <p className="text-lg">Bikini {item}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Brand Section */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-8"></div>
            <h2 className="text-6xl md:text-8xl font-serif text-red-600 tracking-wider">
              aiyu
            </h2>
          </div>
        </div>
      </section>

      {/* Pink Variant Logo */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="w-16 h-16 bg-pink-300 rounded-full mx-auto mb-8"></div>
            <h2 className="text-6xl md:text-8xl font-serif text-pink-300 tracking-wider">
              aiyu
            </h2>
          </div>
        </div>
      </section>

      {/* Final Logo Mark */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="text-8xl md:text-9xl font-serif text-red-600 tracking-wider">
            a;
          </div>
        </div>
      </section>
    </div>
  );
}
