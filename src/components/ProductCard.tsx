'use client';

import Link from 'next/link';
import { MapPin, ShoppingCart, BookOpen } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/lib/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col group border border-amber-50">

      {/* Product image / emoji */}
      <div
        className={`relative bg-gradient-to-br ${product.bgGradient} aspect-[4/3] flex items-center justify-center overflow-hidden`}
      >
        <span className="text-7xl select-none drop-shadow-sm transition-transform duration-300 group-hover:scale-110">
          {product.emoji}
        </span>

        {/* AI Guide badge — always shown, this is the core feature */}
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-full shadow">
          <BookOpen className="w-3 h-3 text-amber-300" />
          <span className="text-amber-200">AI Cultural Guide</span>
        </div>

        {/* Category badge */}
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-stone-700 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {product.category}
        </span>

        {product.isVendorAdded && (
          <span className="absolute bottom-3 left-3 bg-amber-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            New
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-stone-900 text-base leading-snug line-clamp-2">
            {product.name}
          </h3>
          <span className="font-bold text-amber-700 text-base whitespace-nowrap flex-shrink-0">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center gap-1 text-stone-500 text-xs mb-3">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{product.origin}</span>
        </div>

        <p className="text-sm text-stone-600 leading-relaxed line-clamp-2 flex-1 mb-4">
          {product.shortDescription}
        </p>

        {/* AI teaser line */}
        <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-medium bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mb-4">
          <BookOpen className="w-3 h-3 flex-shrink-0" />
          <span>Ask AI about history, culture &amp; recipes</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 text-center bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors"
          >
            Explore &amp; Ask AI
          </Link>
          <button
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="p-2.5 border border-amber-200 rounded-xl text-amber-700 hover:bg-amber-50 hover:border-amber-300 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
