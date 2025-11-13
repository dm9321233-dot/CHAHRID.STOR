import Link from "next/link";
import { Product } from "@/types/product";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 border-transparent hover:border-[#d4af37]">
        <div className="relative h-80 overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.featured && (
            <div className="absolute top-4 right-4 bg-[#d4af37] text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-serif font-semibold text-gray-800 group-hover:text-[#8b1538] transition-colors">
              {product.name}
            </h3>
            <span className="text-[#8b1538] font-bold text-lg">${product.price}</span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {product.category}
            </span>
            <div className="flex gap-1">
              {product.colors.slice(0, 3).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border-2 border-gray-300"
                  style={{ 
                    backgroundColor: color.toLowerCase().includes('burgundy') ? '#8b1538' :
                                   color.toLowerCase().includes('gold') ? '#d4af37' :
                                   color.toLowerCase().includes('emerald') || color.toLowerCase().includes('green') ? '#0f6b5c' :
                                   color.toLowerCase().includes('blue') ? '#1e3a8a' :
                                   color.toLowerCase().includes('terracotta') || color.toLowerCase().includes('rust') || color.toLowerCase().includes('orange') ? '#c65d3b' :
                                   color.toLowerCase().includes('cream') || color.toLowerCase().includes('beige') ? '#f5f1e8' :
                                   color.toLowerCase().includes('black') ? '#000000' :
                                   color.toLowerCase().includes('navy') ? '#1e3a8a' :
                                   color.toLowerCase().includes('purple') ? '#6b21a8' :
                                   color.toLowerCase().includes('teal') ? '#0f766e' :
                                   '#6b7280'
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
