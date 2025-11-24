"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Instagram, X } from "lucide-react";
import AiyuLogo from "@/components/aiyu-logo";
import InstagramFeed from "@/components/instagram-feed";

export default function HomePage() {
  const [showBanner, setShowBanner] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [saleEndTime, setSaleEndTime] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch sale end time from API
  useEffect(() => {
    async function fetchSaleTime() {
      try {
        const response = await fetch('/api/sale-timer');
        if (response.ok) {
          const data = await response.json();
          if (data.isActive) {
            setSaleEndTime(new Date(data.endTime));
          } else {
            setShowBanner(false);
          }
        } else {
          console.error('Failed to fetch sale timer');
          setShowBanner(false);
        }
      } catch (error) {
        console.error('Error fetching sale timer:', error);
        setShowBanner(false);
      } finally {
        setLoading(false);
      }
    }

    fetchSaleTime();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!saleEndTime) return;

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = saleEndTime.getTime() - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        setTimeLeft({ days, hours, minutes });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
        setShowBanner(false);
      }
    };

    // Run immediately on mount
    updateTimer();

    // Then update every minute
    const timer = setInterval(updateTimer, 60000);

    return () => clearInterval(timer);
  }, [saleEndTime]);
  return (
    <div className="min-h-screen">
      {/* Black Friday Sale Banner */}
      {showBanner && !loading && (
        <div className="bg-[#CA2128] text-white py-3 px-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex-1 text-center">
              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6">
                <div className="font-bold text-lg">
                  🎉 BLACK FRIDAY SALE - 40% OFF! 🎉
                </div>
                {saleEndTime ? (
                  <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
                    <span className="text-sm md:text-base font-medium">Sale ends in:</span>
                    <div className="flex items-center gap-1.5">
                      <div className="flex flex-col items-center">
                        <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg min-w-[2.25rem] text-center">
                          <span className="font-mono font-bold text-base">{timeLeft.days}</span>
                        </div>
                        <span className="text-[9px] mt-0.5 uppercase tracking-wider opacity-90">days</span>
                      </div>
                      <span className="text-base font-bold opacity-75 mb-3.5">:</span>
                      <div className="flex flex-col items-center">
                        <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg min-w-[2.25rem] text-center">
                          <span className="font-mono font-bold text-base">{String(timeLeft.hours).padStart(2, '0')}</span>
                        </div>
                        <span className="text-[9px] mt-0.5 uppercase tracking-wider opacity-90">hours</span>
                      </div>
                      <span className="text-base font-bold opacity-75 mb-3.5">:</span>
                      <div className="flex flex-col items-center">
                        <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg min-w-[2.25rem] text-center">
                          <span className="font-mono font-bold text-base">{String(timeLeft.minutes).padStart(2, '0')}</span>
                        </div>
                        <span className="text-[9px] mt-0.5 uppercase tracking-wider opacity-90">mins</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm md:text-base">
                    Limited time only!
                  </div>
                )}
                <Link href="/product" className="underline hover:no-underline">
                  Shop Now →
                </Link>
              </div>
            </div>
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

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
              The Aiyu Tankini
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
