import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div>
      <section className="relative h-[600px] bg-gradient-to-br from-[#8b1538] via-[#5a0e24] to-[#2c1810] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-[#d4af37] rotate-45"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 border-4 border-[#d4af37] rotate-12"></div>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 border-4 border-[#0f6b5c] -rotate-12"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Discover Authentic
              <span className="block text-[#d4af37]">Moroccan Elegance</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Handcrafted abayas featuring traditional Moroccan designs and modern sophistication. 
              Each piece tells a story of heritage and beauty.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-[#d4af37] text-[#2c1810] px-8 py-4 rounded-lg font-semibold hover:bg-[#c19b2f] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Shop Collection
              </Link>
              <Link
                href="/shop?category=Formal"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 border-2 border-white/30"
              >
                View Formal Wear
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#faf9f7] to-transparent"></div>
      </section>

      <section className="py-16 bg-[#faf9f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#8b1538] to-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-[#8b1538]">Premium Quality</h3>
              <p className="text-gray-600">Handcrafted with finest fabrics and attention to detail</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0f6b5c] to-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-[#8b1538]">Fast Shipping</h3>
              <p className="text-gray-600">Worldwide delivery with tracking and care</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#c65d3b] to-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-[#8b1538]">Authentic Design</h3>
              <p className="text-gray-600">Traditional Moroccan patterns and craftsmanship</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-[#8b1538] mb-4">Featured Collection</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our handpicked selection of exquisite abayas, each designed to celebrate 
              the rich heritage of Moroccan fashion.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#8b1538] via-[#d4af37] to-[#0f6b5c] mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-block bg-[#8b1538] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#6b0f2a] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#f5f1e8] to-[#faf9f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-[#8b1538] mb-6">
                The Art of Moroccan Fashion
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Each abaya in our collection is a masterpiece, inspired by centuries of Moroccan 
                craftsmanship. From the intricate zellige patterns to the rich color palettes 
                reminiscent of Moroccan sunsets, every detail honors tradition while embracing 
                contemporary elegance.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Our artisans carefully select premium fabrics and employ time-honored techniques 
                to create pieces that are not just garments, but wearable art that tells the 
                story of Morocco's rich cultural heritage.
              </p>
              <Link
                href="/shop"
                className="inline-block text-[#8b1538] font-semibold hover:text-[#d4af37] transition-colors"
              >
                Discover Our Story →
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-[#d4af37] rounded-lg"></div>
              <div className="relative bg-gradient-to-br from-[#8b1538] to-[#5a0e24] rounded-lg p-8 text-white">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Handcrafted Excellence</h3>
                      <p className="text-gray-200 text-sm">Every stitch tells a story of dedication</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Traditional Patterns</h3>
                      <p className="text-gray-200 text-sm">Authentic Moroccan geometric designs</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">👗</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Modern Comfort</h3>
                      <p className="text-gray-200 text-sm">Contemporary fit meets timeless style</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
