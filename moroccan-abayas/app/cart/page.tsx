"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">🛍️</div>
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Discover our beautiful collection of Moroccan abayas</p>
          <Link
            href="/shop"
            className="inline-block px-8 py-4 bg-[#8b1538] text-white rounded-lg font-semibold hover:bg-[#6b0f2a] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="bg-gradient-to-r from-[#8b1538] to-[#5a0e24] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Shopping Cart</h1>
          <p className="text-xl text-gray-200">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                  className={`p-6 ${index !== cart.length - 1 ? 'border-b-2 border-gray-100' : ''}`}
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="relative w-full sm:w-32 h-48 sm:h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>

                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link
                            href={`/product/${item.id}`}
                            className="text-xl font-serif font-semibold text-gray-800 hover:text-[#8b1538] transition-colors"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-gray-600 mt-1">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          title="Remove from cart"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="text-sm">
                          <span className="text-gray-600">Color:</span>
                          <span className="ml-2 font-semibold text-gray-800">{item.selectedColor}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Size:</span>
                          <span className="ml-2 font-semibold text-gray-800">{item.selectedSize}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                            className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-[#8b1538] hover:text-[#8b1538] transition-colors flex items-center justify-center"
                          >
                            −
                          </button>
                          <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                            className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-[#8b1538] hover:text-[#8b1538] transition-colors flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#8b1538]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <div className="text-sm text-gray-600">
                            ${item.price.toFixed(2)} each
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-semibold transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-serif font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total</span>
                    <span className="text-[#8b1538]">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-[#8b1538] text-white py-4 rounded-lg font-semibold hover:bg-[#6b0f2a] transition-all duration-300 shadow-lg hover:shadow-xl mb-4">
                Proceed to Checkout
              </button>

              <Link
                href="/shop"
                className="block w-full text-center py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:border-[#8b1538] hover:text-[#8b1538] transition-colors"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 pt-6 border-t-2 border-gray-200">
                <div className="flex items-start space-x-3 text-sm text-gray-600">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p>Free worldwide shipping on all orders</p>
                </div>
                <div className="flex items-start space-x-3 text-sm text-gray-600 mt-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p>30-day return policy</p>
                </div>
                <div className="flex items-start space-x-3 text-sm text-gray-600 mt-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p>Secure payment processing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
