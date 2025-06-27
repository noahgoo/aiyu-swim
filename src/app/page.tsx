import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Star,
  Shield,
  Truck,
  Heart,
  Instagram,
  Play,
  Youtube,
} from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Fixed Wave Background */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: "url(/wave.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Main Logo - Even Bigger */}
        <div className="relative z-10 text-center">
          <div className="mb-8">
            <div className="transform scale-[2.5] md:scale-[3.5] lg:scale-[4]">
              <AiyuLogo variant="red" size="3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* The Angel Collection Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 to-pink-200 relative z-20">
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

      {/* Instagram Section */}
      <section className="py-16 bg-red-600 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Instagram Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Instagram className="w-8 h-8 text-white" />
              <h2 className="text-2xl md:text-3xl font-medium text-white">
                @aiyuswim
              </h2>
            </div>
          </div>

          {/* Instagram Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {/* Placeholder Instagram Images */}
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-square bg-gradient-to-br from-pink-200 to-pink-300 rounded-lg overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-pink-600 text-center">
                    <Heart className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">Post {item}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
