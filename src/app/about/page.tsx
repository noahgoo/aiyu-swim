import { Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 to-pink-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-red-600 mb-8 tracking-wider">
            you perfect human.
          </h1>
          <p className="text-xl md:text-2xl text-red-700/80 leading-relaxed">
            We are Aiyu Swim. We believe in reminding you that you are perfect
            just as you are.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-red-600 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Aiyu was born from a simple belief: every woman deserves to
                  feel confident, beautiful, and comfortable in her own skin.
                  We're not just a swimwear brand – we're a movement celebrating
                  the perfect human you already are.
                </p>
                <p>
                  Our name, "Aiyu," represents love, care, and self-acceptance.
                  We design each piece with intention, creating swimwear that
                  moves with you, flatters your unique body, and makes you feel
                  like the angel you are.
                </p>
                <p>
                  From sustainable materials to timeless designs, everything we
                  do is guided by our commitment to both you and our planet.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-200 to-blue-400 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-white text-center">
                <Heart className="w-16 h-16 mx-auto mb-4" />
                <p className="text-lg">Founder Story Image</p>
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
      <section className="py-24 bg-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Ready to be the angel you are?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join the Aiyu community and embrace your perfect self.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="/product"
              className="inline-block bg-white text-red-600 px-8 py-3 rounded-full font-medium hover:bg-red-50 transition-colors"
            >
              Shop The Angel Collection
            </a>
            <a
              href="/contact"
              className="inline-block border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-red-600 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
