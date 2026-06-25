'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, ShoppingCart, Plus, Minus, Trash2, Package } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';

export default function CartDrawer() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [checkoutDone, setCheckoutDone] = useState(false);

  function handleCheckout() {
    setCheckoutDone(true);
  }

  function handleClose() {
    setIsCartOpen(false);
    setCheckoutDone(false);
  }

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-amber-100">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-600" />
            <h2 className="font-bold text-stone-900 text-lg">
              Your Cart
              {totalItems > 0 && (
                <span className="ml-2 text-sm font-medium text-amber-600">
                  ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close cart"
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-thin">
          {checkoutDone ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 animate-fade-in">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-bold text-stone-900 text-xl">
                Checkout Demo Only
              </h3>
              <p className="text-stone-600 text-sm max-w-xs">
                Payment integration coming soon! In the full version, Stripe
                checkout will be integrated here for secure payments.
              </p>
              <button
                onClick={() => setCheckoutDone(false)}
                className="mt-4 text-sm text-amber-700 hover:text-amber-800 underline"
              >
                Back to cart
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-amber-300" />
              </div>
              <p className="text-stone-500 font-medium">Your cart is empty</p>
              <Link
                href="/explore"
                onClick={handleClose}
                className="text-sm bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 py-4 border-b border-amber-50 last:border-0"
                >
                  {/* Product thumbnail */}
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.bgGradient} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-2xl">{product.emoji}</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-stone-900 text-sm leading-snug line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {product.origin}
                    </p>
                    <p className="text-sm font-bold text-amber-700 mt-1">
                      ${(product.price * quantity).toFixed(2)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(product.id, quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-semibold text-stone-900 w-6 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(product.id, quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="ml-2 text-stone-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!checkoutDone && items.length > 0 && (
          <div className="px-6 py-5 border-t border-amber-100 bg-amber-50 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-stone-600 font-medium">Subtotal</span>
              <span className="text-xl font-bold text-stone-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-stone-500">
              Shipping and taxes calculated at checkout.
            </p>
            <button
              onClick={handleCheckout}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full text-stone-500 hover:text-red-500 text-sm transition-colors"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
