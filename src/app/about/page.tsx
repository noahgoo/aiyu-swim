import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Leaf, Award, Users } from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FACCCF" }}>
      {/* Hero Section */}
      <section className="py-24" style={{ backgroundColor: "#CA2128" }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
            We are{" "}
            <AiyuLogo
              variant="red"
              size="xl"
              className="filter brightness-0 invert inline-block align-middle mx-2"
            />{" "}
            Swim. We believe in reminding you that you are perfect just as you
            are.
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Our swimwear is designed to celebrate every body and make you feel
            confident, beautiful, and empowered.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl md:text-4xl font-serif mb-6"
                style={{ color: "#CA2128" }}
              >
                Our Story
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                <AiyuLogo
                  variant="red"
                  size="sm"
                  className="inline-block align-middle mr-1"
                />{" "}
                was born from a simple belief: every woman deserves to feel
                amazing in her own skin. We started this journey to create
                swimwear that celebrates authenticity and self-love.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our name, "
                <AiyuLogo
                  variant="red"
                  size="sm"
                  className="inline-block align-middle mx-1"
                />
                ," represents love, care, and self-acceptance. It's a reminder
                that you are perfect, just as you are.
              </p>
            </div>

            <div
              className="aspect-square rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: "#FACCCF" }}
            >
              <div className="text-center" style={{ color: "#CA2128" }}>
                <Heart className="w-24 h-24 mx-auto mb-4" />
                <p className="text-xl font-medium">Founder Photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-red-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-red-600 mb-6">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-4 tracking-wider">
                SELF-LOVE
              </h3>
              <p className="text-gray-700">
                Celebrating every body type and reminding you that you are
                perfect exactly as you are.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-4 tracking-wider">
                SUSTAINABILITY
              </h3>
              <p className="text-gray-700">
                Using eco-friendly materials and practices to protect the oceans
                we love to swim in.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-4 tracking-wider">
                QUALITY
              </h3>
              <p className="text-gray-700">
                Creating timeless pieces that are built to last and make you
                feel amazing every time you wear them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24" style={{ backgroundColor: "#CA2128" }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
            Join the{" "}
            <AiyuLogo
              variant="red"
              size="lg"
              className="filter brightness-0 invert inline-block align-middle mx-2"
            />{" "}
            community and embrace your perfect self.
          </h2>
          <Link href="/product">
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-pink-50 rounded-full px-12 py-4 text-lg tracking-wider"
            >
              SHOP THE COLLECTION
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
