import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Scissors } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FACCCF" }}>
      {/* Hero Section */}
      <section className="py-24" style={{ backgroundColor: "#CA2128" }}>
        <div className="max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-lancelot text-white mb-8 leading-tight">
            Timeless. Thoughtful. Made to last.
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto font-avenir">
            We&apos;re here to help every woman feel beautiful and confident
            with quality pieces designed to flatter real bodies. You are an
            angel.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl md:text-4xl font-lancelot mb-6"
                style={{ color: "#CA2128" }}
              >
                Our Story
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed font-avenir">
                We&apos;re Mylee and Miya—two best friends who share a love for
                fashion and a hope to help all women feel confident in their own
                skin.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-avenir">
                We set out to create a swimwear brand that offers a range of
                coverage without compromising on style: timeless, unique pieces
                that are thoughtfully made and designed to last.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-avenir">
                We believe in mindful production and ethical sourcing. In a
                world where clothing is often overproduced and quickly
                discarded, we&apos;re committed to doing things differently.
                Each Aiyu swimsuit is made in small, limited quantities using
                high-quality materials meant to be worn for years to come. Our
                hope is to create pieces you&apos;ll keep coming back to, not
                tossed after one season or trend.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-avenir">
                We&apos;re so glad you&apos;re here—and hope you&apos;ll stick
                around for more to come!
              </p>
            </div>

            <div className="max-w-md mx-auto lg:mx-0">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/founder_photo_2.png"
                  alt="Mylee and Miya - Aiyu Founders"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-red-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-lancelot text-red-600 mb-6">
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
              <p className="text-gray-700 font-avenir">
                We believe everyone deserves to feel confident, beautiful, and
                at home in their own skin. Our mission is to create swimwear
                that flatters real bodies and empowers you to love yours.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-4 tracking-wider">
                SUSTAINABILITY
              </h3>
              <p className="text-gray-700 font-avenir">
                We&apos;re committed to mindful production and ethical sourcing.
                In a world of fast fashion and overconsumption, Aiyu chooses the
                slower, intentional path—producing in small batches and
                prioritizing the planet in every decision.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Scissors className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-4 tracking-wider">
                QUALITY THAT LASTS
              </h3>
              <p className="text-gray-700 font-avenir">
                Our swimsuits are made with premium materials in limited runs,
                designed to last season after season. We don&apos;t follow
                trends—we design timeless pieces you&apos;ll reach for again and
                again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24" style={{ backgroundColor: "#CA2128" }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-lancelot text-white mb-8">
            Experience the difference.
          </h2>
          <Link href="/product">
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-pink-50 rounded-full px-12 py-4 text-lg tracking-wider"
            >
              SHOP OUR FIRST DROP
            </Button>
          </Link>
        </div>
      </section>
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
