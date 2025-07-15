import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Instagram } from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";
import InstagramFeed from "@/components/instagram-feed";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Fixed Wave Background */}
      <section
        className="relative h-[60vh] md:h-[65vh] flex items-center justify-center mobile-hero"
        style={{
          backgroundImage: "url(/background3.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        }}
      >
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Main Logo - Responsive sizing */}
        <div className="relative z-10 text-center">
          <div className="mb-8">
            <AiyuLogo variant="red" size="6xl" className="md:hidden" />
            <AiyuLogo variant="red" size="10xl" className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* The Angel Collection Section */}
      <section
        className="py-12 relative z-20"
        style={{ backgroundColor: "#FACCCF" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p
              className="text-lg font-medium tracking-wider uppercase mb-4 font-avenir"
              style={{ color: "#CA2128" }}
            >
              AIYU&apos;S FIRST LAUNCH:
            </p>
            <h2
              className="text-5xl md:text-6xl font-lancelot mb-12"
              style={{ color: "#CA2128" }}
            >
              Little Black Tankini
            </h2>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 max-w-5xl mx-auto">
            {/* Product 1 - Bottom */}
            <div className="text-center">
              <div
                className="w-full aspect-[4/5] overflow-hidden"
                style={{
                  borderRadius: "50% 50% 0 0",
                }}
              >
                <Image
                  src="/product-bottom.JPG"
                  alt="Aiyu Swimsuit Bottom"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product 2 - Photo */}
            <div className="text-center">
              <div
                className="w-full aspect-[4/5] overflow-hidden"
                style={{
                  borderRadius: "50% 50% 0 0",
                }}
              >
                <Image
                  src="/product-photo.JPG"
                  alt="Aiyu Swimsuit"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product 3 - Top */}
            <div className="text-center">
              <div
                className="w-full aspect-[4/5] overflow-hidden"
                style={{
                  borderRadius: "50% 50% 0 0",
                }}
              >
                <Image
                  src="/product-top.JPG"
                  alt="Aiyu Swimsuit Top"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/product">
              <Button
                size="lg"
                className="text-white rounded-full px-8 md:px-12 py-3 md:py-4 text-base md:text-lg tracking-wider hover:opacity-90 transition-opacity mobile-button w-full md:w-auto"
                style={{ backgroundColor: "#CA2128" }}
              >
                SHOP NOW
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section
        className="py-10 relative z-20"
        style={{ backgroundColor: "#8B0000" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Instagram Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Instagram className="w-8 h-8 text-white" />
              <h2 className="text-2xl md:text-3xl font-medium text-white font-avenir italic">
                @aiyuswim
              </h2>
            </div>
          </div>

          {/* Instagram Grid */}
          <div className="mb-12 max-w-5xl mx-auto">
            <InstagramFeed />
          </div>
        </div>
      </section>

      {/* Fixed Logo Icon - Bottom Right */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <Image
          src="/aiyulogo-13.png"
          alt="Aiyu Logo"
          width={64}
          height={64}
          className="w-12 h-12 md:w-16 md:h-16 object-contain"
        />
      </div>
    </div>
  );
}
