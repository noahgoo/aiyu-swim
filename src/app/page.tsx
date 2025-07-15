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
        className="relative h-[65vh] flex items-center justify-center"
        style={{
          backgroundImage: "url(/background3.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Main Logo - Even Bigger */}
        <div className="relative z-10 text-center">
          <div className="mb-8">
            <AiyuLogo variant="red" size="10xl" />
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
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
                className="text-white rounded-full px-12 py-4 text-lg tracking-wider hover:opacity-90 transition-opacity"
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
