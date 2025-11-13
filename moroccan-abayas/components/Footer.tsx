export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#8b1538] to-[#5a0e24] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-4 text-[#d4af37]">Moroccan Abayas</h3>
            <p className="text-sm text-gray-200">
              Authentic Moroccan fashion bringing traditional elegance to modern women.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[#d4af37]">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/shop" className="hover:text-[#d4af37] transition-colors">All Products</a></li>
              <li><a href="/shop?category=Formal" className="hover:text-[#d4af37] transition-colors">Formal Abayas</a></li>
              <li><a href="/shop?category=Casual" className="hover:text-[#d4af37] transition-colors">Casual Abayas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[#d4af37]">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Size Guide</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[#d4af37]">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Pinterest</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#d4af37]/30 mt-8 pt-8 text-center text-sm text-gray-200">
          <p>&copy; 2024 Moroccan Abayas. All rights reserved.</p>
        </div>
      </div>

      <div className="h-2 bg-gradient-to-r from-[#d4af37] via-[#0f6b5c] to-[#d4af37]"></div>
    </footer>
  );
}
