'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  MapPin,
  Tag,
  ShoppingCart,
  CreditCard,
  ArrowLeft,
  QrCode,
  ChefHat,
  BookOpen,
  Globe,
  FlaskConical,
  Cog,
  CheckCircle,
  Sparkles,
  Quote,
} from 'lucide-react';
import { useProducts } from '@/lib/context/ProductContext';
import { useCart } from '@/lib/context/CartContext';
import AIChatBox from '@/components/AIChatBox';
import ProductReviews from '@/components/ProductReviews';

type Tab = 'culture' | 'story' | 'ingredients' | 'process' | 'recipes';

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'culture',     label: 'Cultural Roots',  icon: Globe        },
  { key: 'story',       label: 'Brand Story',     icon: BookOpen     },
  { key: 'ingredients', label: 'Ingredients',     icon: FlaskConical },
  { key: 'process',     label: "How It's Made",   icon: Cog          },
  { key: 'recipes',     label: 'Recipes',         icon: ChefHat      },
];

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<Tab>('culture');
  const [addedToCart, setAddedToCart] = useState(false);

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center text-center px-4 gap-6">
        <span className="text-7xl">🔍</span>
        <h1 className="text-2xl font-bold text-stone-900">Product Not Found</h1>
        <p className="text-stone-500 max-w-sm">
          This product does not exist or may have been removed.
        </p>
        <Link
          href="/explore"
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-3 rounded-2xl transition-colors"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  function handleAddToCart() {
    addToCart(product!);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  // Extract a cultural highlight sentence for the pull-quote
  const culturalHighlight = product.culturalBackground.split('.')[0] + '.';

  return (
    <div className="min-h-screen bg-amber-50">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <Link
            href="/explore"
            className="flex items-center gap-1 hover:text-amber-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Explore
          </Link>
          <span>/</span>
          <span className="text-stone-400">{product.category}</span>
          <span>/</span>
          <span className="text-stone-700 font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* =========================================================
          MAIN HERO — Product info (left) + AI Guide (right)
          AI guide is co-equal, above the fold on desktop
      ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT — Product visual + purchase */}
          <div className="flex flex-col gap-6">

            {/* Product visual */}
            <div
              className={`bg-gradient-to-br ${product.bgGradient} rounded-3xl aspect-square flex items-center justify-center shadow-lg relative overflow-hidden`}
            >
              <span className="text-[8rem] md:text-[9rem] drop-shadow-xl select-none">
                {product.emoji}
              </span>
              {/* Subtle radial glow */}
              <div className="absolute inset-0 bg-white/10 rounded-3xl" />
            </div>

            {/* Purchase widget */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6 space-y-5">

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span className="flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <Tag className="w-3 h-3" />
                  {product.category}
                </span>
                <span className="flex items-center gap-1 bg-stone-100 text-stone-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <MapPin className="w-3 h-3" />
                  {product.origin}
                </span>
                {product.isVendorAdded && (
                  <span className="bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    Newly Listed
                  </span>
                )}
              </div>

              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-stone-900 leading-tight mb-2">
                  {product.name}
                </h1>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-amber-700">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-stone-400">per unit</span>
              </div>

              {/* Best uses */}
              {product.bestUses.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                    Best Used For
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.bestUses.slice(0, 4).map((use) => (
                      <span
                        key={use}
                        className="bg-amber-50 border border-amber-200 text-stone-700 text-xs px-3 py-1.5 rounded-full"
                      >
                        {use}
                      </span>
                    ))}
                    {product.bestUses.length > 4 && (
                      <span className="text-xs text-stone-400 self-center">
                        +{product.bestUses.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="border-t border-amber-100" />

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 font-bold py-4 rounded-2xl transition-all text-sm shadow ${
                    addedToCart
                      ? 'bg-green-600 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white font-bold py-4 rounded-2xl transition-all text-sm"
                >
                  <CreditCard className="w-4 h-4" />
                  Buy Now
                </button>
              </div>

              {/* Brand */}
              <div className="flex items-center gap-3 pt-1">
                <div
                  className={`w-9 h-9 rounded-lg bg-gradient-to-br ${product.bgGradient} flex items-center justify-center text-xl flex-shrink-0`}
                >
                  {product.emoji}
                </div>
                <div>
                  <p className="text-xs text-stone-500">Produced by</p>
                  <p className="text-sm font-semibold text-stone-900">{product.brand}</p>
                  <p className="text-xs text-stone-500">{product.origin}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — AI Cultural Guide (same visual weight as left column) */}
          <div className="flex flex-col gap-4">

            {/* Callout header above the chat */}
            <div className="bg-gradient-to-br from-stone-900 to-amber-950 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </div>
                <span className="text-amber-300 text-xs font-semibold uppercase tracking-widest">
                  The TasteRoots AI Difference
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white leading-snug mb-2">
                Every product has a story.
                <br />
                <span className="text-amber-300">Ask your AI Cultural Guide.</span>
              </h2>
              <p className="text-stone-400 text-sm leading-relaxed">
                This isn&apos;t a product listing — it&apos;s a cultural experience.
                Your AI guide knows the history, traditions, and recipes behind{' '}
                <span className="text-amber-200 font-medium">{product.name}</span>{' '}
                and is ready to explore them with you.
              </p>

              {/* Feature list */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {[
                  { icon: Globe,    label: 'Cultural history'   },
                  { icon: ChefHat,  label: 'Authentic recipes'  },
                  { icon: BookOpen, label: 'Brand story'         },
                  { icon: Sparkles, label: 'Gifting advice'      },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 text-xs text-stone-400">
                    <Icon className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* The AI chat — hero variant (taller message area) */}
            <div className="flex-1">
              <AIChatBox product={product} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CULTURAL HIGHLIGHT — Pull quote
      ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl px-8 py-10 md:px-14 overflow-hidden">
          {/* Background emoji */}
          <span
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[7rem] opacity-10 select-none pointer-events-none"
            aria-hidden="true"
          >
            {product.emoji}
          </span>

          <Quote className="w-8 h-8 text-amber-200/60 mb-4" />
          <blockquote className="relative text-white text-xl md:text-2xl font-semibold leading-relaxed max-w-3xl">
            {culturalHighlight}
          </blockquote>
          <div className="mt-4 flex items-center gap-2">
            <div className="h-0.5 w-8 bg-amber-300/60" />
            <p className="text-amber-200 text-sm font-medium">
              From the cultural story of {product.name}
            </p>
          </div>

          {/* Invite to explore more in AI */}
          <button
            onClick={() => {
              const chatInput = document.querySelector<HTMLInputElement>('input[placeholder*="history"]');
              if (chatInput) {
                chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                chatInput.focus();
                chatInput.value = 'Tell me the cultural story';
                chatInput.dispatchEvent(new Event('input', { bubbles: true }));
              }
            }}
            className="mt-5 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Explore full cultural history with AI
          </button>
        </div>
      </section>

      {/* =========================================================
          DETAIL TABS — Culture first
      ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden">

          {/* Tab bar */}
          <div className="flex overflow-x-auto border-b border-amber-100">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 border-b-2 ${
                  activeTab === key
                    ? 'border-amber-600 text-amber-700 bg-amber-50'
                    : 'border-transparent text-stone-500 hover:text-stone-700 hover:bg-stone-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {key === 'culture' && (
                  <span className="ml-1 bg-amber-100 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    AI
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="p-8">

            {activeTab === 'culture' && (
              <div className="max-w-3xl animate-fade-in">
                <div className="flex items-center gap-2 mb-5">
                  <Globe className="w-5 h-5 text-amber-600" />
                  <h3 className="text-xl font-bold text-stone-900">Cultural Background</h3>
                  <span className="bg-amber-100 text-amber-700 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                    Ask AI for more
                  </span>
                </div>
                <p className="text-stone-700 leading-relaxed mb-6">{product.culturalBackground}</p>
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                  <p className="text-sm font-semibold text-amber-800 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Want to go deeper?
                  </p>
                  <p className="text-sm text-amber-700">
                    Your AI Cultural Guide at the top of this page knows far more — ask it about
                    specific traditions, historical context, or how this product fits into
                    everyday life in {product.origin.split(',').pop()?.trim()}.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'story' && (
              <div className="max-w-3xl animate-fade-in">
                <h3 className="text-xl font-bold text-stone-900 mb-4">
                  About {product.brand}
                </h3>
                <p className="text-stone-700 leading-relaxed">{product.story}</p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="max-w-3xl animate-fade-in">
                <h3 className="text-xl font-bold text-stone-900 mb-5">Ingredients</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  {product.ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-amber-50 rounded-xl p-3.5 border border-amber-100"
                    >
                      <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                      <span className="text-stone-800 text-sm font-medium">{ing}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-stone-500">
                  No artificial preservatives, colors, or additives. Traditional methods only.
                </p>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="max-w-3xl animate-fade-in">
                <h3 className="text-xl font-bold text-stone-900 mb-4">
                  How It&apos;s Made
                </h3>
                <p className="text-stone-700 leading-relaxed">{product.process}</p>
              </div>
            )}

            {activeTab === 'recipes' && (
              <div className="max-w-3xl animate-fade-in space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-stone-900">Suggested Recipes</h3>
                  <span className="text-xs text-stone-400 italic">
                    Ask AI for more recipe ideas
                  </span>
                </div>
                {product.recipes.length > 0 ? (
                  product.recipes.map((recipe, ri) => (
                    <div
                      key={ri}
                      className="bg-amber-50 rounded-2xl border border-amber-100 p-6"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-7 h-7 bg-amber-600 rounded-lg flex items-center justify-center">
                          <ChefHat className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-bold text-stone-900">{recipe.name}</h4>
                      </div>
                      <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                        {recipe.description}
                      </p>
                      <ol className="space-y-2">
                        {recipe.steps.map((step, si) => (
                          <li key={si} className="flex gap-3 text-sm">
                            <span className="font-bold text-amber-600 flex-shrink-0 mt-0.5">
                              {si + 1}.
                            </span>
                            <span className="text-stone-700 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))
                ) : (
                  <p className="text-stone-500 text-sm">
                    No recipes listed yet — ask the AI Guide above for recipe suggestions!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          CUSTOMER REVIEWS
      ========================================================= */}
      <ProductReviews productId={product.id} productName={product.name} />

      {/* =========================================================
          QR CODE SECTION
      ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-4">
        <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3">
                <QrCode className="w-4 h-4" />
                Physical + Digital Experience
              </div>
              <h3 className="text-2xl font-bold mb-3">
                Scan the Packaging QR Code
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed mb-4">
                Every TasteRoots AI product ships with a QR code on the
                packaging. Scan it to access the full digital experience anywhere:
              </p>
              <ul className="space-y-2 text-sm text-stone-300">
                {[
                  'Full cultural story and heritage background',
                  'Step-by-step recipes in multiple languages',
                  'AI Cultural Guide — chat from your phone',
                  'Reorder and gifting options',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-amber-400">
                QR code generation coming in the next platform update.
              </p>
            </div>

            {/* QR Placeholder */}
            <div className="flex justify-center">
              <div className="bg-white p-5 rounded-2xl inline-block shadow-xl">
                <div className="w-40 h-40 relative grid grid-cols-7 grid-rows-7 gap-0.5">
                  {Array.from({ length: 49 }).map((_, i) => {
                    const col = i % 7;
                    const row = Math.floor(i / 7);
                    const inTL = row < 3 && col < 3;
                    const inTR = row < 3 && col > 3;
                    const inBL = row > 3 && col < 3;
                    const isCenter = row === 1 && col === 1;
                    const dark =
                      (inTL || inTR || inBL) && !isCenter
                        ? true
                        : !inTL && !inTR && !inBL
                        ? Math.sin(i * 0.9) > 0
                        : false;
                    return (
                      <div
                        key={i}
                        className={`rounded-sm ${dark ? 'bg-stone-900' : 'bg-stone-100'}`}
                      />
                    );
                  })}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white rounded-sm p-1">
                      <span className="text-base">🌿</span>
                    </div>
                  </div>
                </div>
                <p className="text-center text-[10px] text-stone-500 mt-2 font-medium">
                  QR CODE PLACEHOLDER
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
