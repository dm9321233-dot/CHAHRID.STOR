"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === params.id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
          <button
            onClick={() => router.push("/shop")}
            className="px-6 py-3 bg-[#8b1538] text-white rounded-lg hover:bg-[#6b0f2a] transition-colors"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert("Please select both color and size");
      return;
    }

    addToCart(product, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-600 hover:text-[#8b1538] mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="relative h-[600px] bg-white rounded-lg overflow-hidden shadow-lg mb-4">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-24 rounded-lg overflow-hidden border-4 transition-all ${
                    selectedImage === index ? "border-[#8b1538]" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              {product.featured && (
                <span className="inline-block bg-[#d4af37] text-white px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  Featured
                </span>
              )}
              
              <h1 className="text-4xl font-serif font-bold text-gray-800 mb-4">{product.name}</h1>
              
              <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-gray-200">
                <span className="text-4xl font-bold text-[#8b1538]">${product.price}</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-full">
                  {product.category}
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Color <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        selectedColor === color
                          ? "border-[#8b1538] bg-[#8b1538] text-white"
                          : "border-gray-300 hover:border-[#8b1538] text-gray-700"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Size <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-16 h-12 rounded-lg border-2 font-semibold transition-all ${
                        selectedSize === size
                          ? "border-[#8b1538] bg-[#8b1538] text-white"
                          : "border-gray-300 hover:border-[#8b1538] text-gray-700"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  addedToCart
                    ? "bg-green-600 text-white"
                    : "bg-[#8b1538] text-white hover:bg-[#6b0f2a] shadow-lg hover:shadow-xl"
                }`}
              >
                {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
              </button>

              <div className="mt-8 pt-8 border-t-2 border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-4">Product Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#d4af37] mr-2">✦</span>
                    Premium quality fabric
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#d4af37] mr-2">✦</span>
                    Traditional Moroccan embroidery
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#d4af37] mr-2">✦</span>
                    Comfortable and elegant fit
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#d4af37] mr-2">✦</span>
                    Easy care and maintenance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-serif font-bold text-[#8b1538] mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
