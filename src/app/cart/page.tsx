'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Package } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);

  if (checkoutDone) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center animate-fade-in">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-3">
            Checkout Demo Only
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed mb-6">
            Payment integration coming soon! In the full version, Stripe
            checkout will be integrated here for secure global payments with
            support for all major cards and local payment methods.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-800">
            <strong>Order Summary:</strong> {totalItems} item{totalItems !== 1 ? 's' : ''} · Total: ${subtotal.toFixed(2)}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setCheckoutDone(false)}
              className="flex-1 border border-amber-200 text-amber-700 hover:bg-amber-50 font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              Back to Cart
            </button>
            <Link
              href="/explore"
              className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link
            href="/explore"
            className="flex items-center gap-1.5 text-stone-500 hover:text-amber-700 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
          <div className="h-4 w-px bg-stone-300" />
          <h1 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-amber-600" />
            Shopping Cart
            {totalItems > 0 && (
              <span className="text-base font-medium text-stone-500">
                ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
            )}
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-7xl mb-6">🛒</div>
            <h2 className="text-xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
            <p className="text-stone-500 text-sm mb-8 max-w-sm">
              Discover traditional foods from artisan producers and start building
              your cultural food collection.
            </p>
            <Link
              href="/explore"
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-3.5 rounded-2xl transition-colors"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-amber-50 flex items-center justify-between">
                  <span className="font-semibold text-stone-900 text-sm">
                    {totalItems} {totalItems === 1 ? 'product' : 'products'}
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-stone-400 hover:text-red-500 text-xs font-medium transition-colors"
                  >
                    Clear all
                  </button>
                </div>

                <ul className="divide-y divide-amber-50">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-5 p-5">
                      {/* Thumbnail */}
                      <div
                        className={`w-20 h-20 rounded-xl bg-gradient-to-br ${product.bgGradient} flex items-center justify-center flex-shrink-0`}
                      >
                        <span className="text-3xl">{product.emoji}</span>
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${product.id}`}
                              className="font-semibold text-stone-900 text-sm hover:text-amber-700 transition-colors line-clamp-2"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-stone-500 mt-0.5">
                              {product.origin} · {product.category}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-stone-400 hover:text-red-500 transition-colors flex-shrink-0"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                              aria-label="Decrease"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-bold text-stone-900 w-7 text-center">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                              aria-label="Increase"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Line total */}
                          <div className="text-right">
                            <span className="font-bold text-stone-900 text-sm">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                            {quantity > 1 && (
                              <p className="text-[11px] text-stone-400">
                                ${product.price.toFixed(2)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6 sticky top-20">
                <h2 className="font-bold text-stone-900 text-lg mb-5">Order Summary</h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm text-stone-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-stone-600">
                    <span>Shipping</span>
                    <span className="text-amber-600 font-medium">TBD at checkout</span>
                  </div>
                  <div className="flex justify-between text-sm text-stone-600">
                    <span>Tax</span>
                    <span className="text-amber-600 font-medium">TBD at checkout</span>
                  </div>
                  <div className="border-t border-amber-100 pt-3 flex justify-between font-bold text-stone-900">
                    <span>Estimated Total</span>
                    <span className="text-xl text-amber-700">${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutDone(true)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-2xl transition-colors text-sm shadow-md"
                >
                  Proceed to Checkout
                </button>

                <p className="text-center text-xs text-stone-400 mt-3">
                  Demo only — payment integration coming soon
                </p>

                <div className="mt-5 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <p className="text-xs text-stone-600 text-center">
                    🌿 By purchasing, you&apos;re supporting traditional food
                    producers and helping preserve cultural culinary heritage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
