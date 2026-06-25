import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Globe,
  BookOpen,
  ShoppingBag,
  QrCode,
  Users,
  MessageCircle,
  Quote,
} from 'lucide-react';
import { defaultProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const featured = defaultProducts.slice(0, 6);

  return (
    <>
      {/* ====================================================
          HERO
      ==================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 text-white">
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />

        {/* Decorative emojis */}
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span className="absolute top-6 left-6 text-7xl opacity-10">🌾</span>
          <span className="absolute top-12 right-12 text-6xl opacity-10">🫙</span>
          <span className="absolute bottom-10 left-20 text-5xl opacity-10">🍵</span>
          <span className="absolute bottom-6 right-6 text-6xl opacity-10">🌶️</span>
          <span className="absolute top-1/2 left-[55%] text-5xl opacity-10">🍜</span>
          <span className="absolute top-1/3 left-[10%] text-4xl opacity-10">🍰</span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-400/25 text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4" />
              AI Cultural Storytelling Platform
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              Discover Traditional Food
              <br />
              <span className="text-amber-400">Through AI</span>
            </h1>

            <p className="text-lg md:text-xl text-stone-300 max-w-xl mb-4 leading-relaxed">
              TasteRoots AI helps traditional food brands tell their story,
              recommend recipes, and sell directly to modern customers.
            </p>

            {/* The key differentiator */}
            <div className="flex items-start gap-3 bg-amber-500/10 border border-amber-400/20 rounded-xl px-5 py-4 mb-10 max-w-xl">
              <BookOpen className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-200 leading-relaxed">
                <span className="font-semibold text-amber-300">This is not a regular store.</span>{' '}
                Every product comes with an AI Cultural Guide — chat with it about
                history, recipes, and the story behind every ingredient.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-8 py-4 rounded-2xl transition-colors shadow-lg text-sm"
              >
                Explore Foods
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/vendor"
                className="inline-flex items-center justify-center gap-2 border-2 border-stone-600 text-stone-300 hover:border-stone-400 hover:text-white font-bold px-8 py-4 rounded-2xl transition-colors text-sm"
              >
                List Your Product
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-16 flex flex-wrap gap-8">
            {[
              { value: '50+',  label: 'Traditional Foods'    },
              { value: 'AI',   label: 'Cultural Guide per product' },
              { value: '12+',  label: 'Cultural Regions'     },
            ].map(({ value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-3xl font-black text-amber-400">{value}</span>
                <span className="text-sm text-stone-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          AI GUIDE FEATURE CALLOUT
          (before product grid — establishes the concept)
      ==================================================== */}
      <section className="bg-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Left: explanation */}
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-2 text-amber-600 text-sm font-semibold uppercase tracking-widest mb-4">
                  <BookOpen className="w-4 h-4" />
                  The Core Feature
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4 leading-tight">
                  Every Product Gets an
                  <br />
                  <span className="text-amber-600">AI Cultural Guide</span>
                </h2>
                <p className="text-stone-600 leading-relaxed text-sm mb-6">
                  Visit any product page and you will find a full AI assistant that
                  knows the cultural history, traditional production methods, authentic
                  recipes, and gift-giving context for that specific product. Ask it
                  anything — in plain conversation.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    {
                      q: '"What is the cultural significance of this soy sauce?"',
                      a: 'Your guide explains 400 years of Taiwanese fermentation tradition.',
                    },
                    {
                      q: '"What recipe can I make with this tonight?"',
                      a: 'Instant step-by-step instructions, culturally authentic.',
                    },
                    {
                      q: '"Would this make a good gift?"',
                      a: 'Thoughtful context on meaning, presentation, and pairing.',
                    },
                  ].map(({ q, a }) => (
                    <div key={q} className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                      <p className="text-sm font-semibold text-stone-800 mb-1 flex items-start gap-2">
                        <MessageCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="italic">{q}</span>
                      </p>
                      <p className="text-xs text-stone-500 ml-6">{a}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm"
                >
                  Try the AI Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Right: mock chat preview */}
              <div className="bg-stone-900 p-8 md:p-12 flex flex-col justify-center">
                <div className="bg-stone-800 rounded-2xl border border-stone-700 overflow-hidden max-w-sm mx-auto w-full">
                  {/* Chat header */}
                  <div className="px-4 py-3 bg-gradient-to-r from-stone-800 to-amber-900/50 border-b border-stone-700 flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                      <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold">AI Cultural Guide</p>
                      <p className="text-stone-500 text-[10px]">Alishan High Mountain Oolong Tea</p>
                    </div>
                    <div className="ml-auto w-2 h-2 rounded-full bg-green-400" />
                  </div>

                  {/* Mock messages */}
                  <div className="p-4 space-y-3 text-xs">
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-stone-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <BookOpen className="w-3 h-3 text-amber-400" />
                      </div>
                      <div className="bg-stone-700 rounded-2xl rounded-tl-sm px-3 py-2.5 max-w-[85%]">
                        <p className="text-stone-200 leading-relaxed">
                          I&apos;m your Cultural Guide for this oolong tea. Ask me about its 400-year mountain heritage, how to brew it traditionally, or why it makes a remarkable gift.
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-amber-600 rounded-2xl rounded-tr-sm px-3 py-2.5 max-w-[80%]">
                        <p className="text-white leading-relaxed">
                          Why is high-mountain tea considered better?
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-stone-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <BookOpen className="w-3 h-3 text-amber-400" />
                      </div>
                      <div className="bg-stone-700 rounded-2xl rounded-tl-sm px-3 py-2.5 max-w-[85%]">
                        <p className="text-stone-200 leading-relaxed">
                          At 1,400m elevation, cool temperatures and dramatic day-night swings slow leaf growth dramatically. Slower growth concentrates natural sugars and amino acids — creating that signature creamy, floral sweetness...
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    <div className="flex gap-2 bg-stone-700/50 rounded-xl px-3 py-2 border border-stone-600">
                      <span className="text-stone-500 text-xs flex-1">Ask about history, recipes, culture...</span>
                      <div className="w-6 h-6 bg-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FEATURED PRODUCTS
      ==================================================== */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
              Curated Collection
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-stone-900">
              Featured Traditional Foods
            </h2>
            <p className="mt-3 text-stone-500 max-w-xl mx-auto">
              Each card below links to a full AI Cultural Guide — click any product
              to start a conversation about its history, culture, and recipes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 border-2 border-amber-600 text-amber-700 font-bold px-8 py-3 rounded-2xl hover:bg-amber-600 hover:text-white transition-colors"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================
          CULTURAL PULL QUOTES
      ==================================================== */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-stone-400 text-sm font-semibold uppercase tracking-widest">
              Stories Worth Knowing
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold text-stone-900">
              The Culture Behind the Ingredients
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: '🫙',
                quote: 'Soy sauce has been central to Taiwanese cuisine for over 400 years — it is not merely a condiment, it is the soul of countless dishes.',
                product: 'Traditional Taiwanese Soy Sauce',
                origin: 'Yunlin, Taiwan',
              },
              {
                emoji: '🍵',
                quote: 'At 1,400 meters elevation, tea plants grow slowly in cool mist. That slowness is what creates the legendary floral and creamy depth of Alishan oolong.',
                product: 'Alishan High Mountain Oolong',
                origin: 'Alishan, Taiwan',
              },
              {
                emoji: '🍜',
                quote: "Hsinchu's seasonal trade winds have been drying rice noodles for over 300 years — a natural phenomenon that creates texture no factory can replicate.",
                product: 'Sun-Dried Rice Noodles',
                origin: 'Hsinchu, Taiwan',
              },
            ].map(({ emoji, quote, product, origin }) => (
              <div
                key={product}
                className="bg-amber-50 rounded-2xl border border-amber-100 p-6 flex flex-col gap-4"
              >
                <Quote className="w-6 h-6 text-amber-300" />
                <p className="text-stone-700 text-sm leading-relaxed italic flex-1">
                  {quote}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-amber-100">
                  <span className="text-2xl">{emoji}</span>
                  <div>
                    <p className="text-xs font-bold text-stone-800">{product}</p>
                    <p className="text-xs text-stone-500">{origin}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          HOW IT WORKS
      ==================================================== */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
              Simple and Powerful
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-stone-900">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: Globe,
                title: 'Discover',
                description:
                  'Browse our curated marketplace of handpicked traditional foods from artisan producers across Taiwan and beyond.',
              },
              {
                step: '02',
                icon: BookOpen,
                title: 'Ask the AI Guide',
                description:
                  "Each product has a full AI Cultural Guide. Ask about history, recipes, gifting advice, or culture — in plain conversation.",
              },
              {
                step: '03',
                icon: ShoppingBag,
                title: 'Enjoy',
                description:
                  "Order directly from traditional food vendors, support cultural preservation, and experience the world's food heritage at home.",
              },
            ].map(({ step, icon: Icon, title, description }) => (
              <div
                key={step}
                className="relative bg-white rounded-2xl p-8 border border-amber-100 shadow-sm"
              >
                <span className="absolute top-6 right-6 text-5xl font-black text-amber-100 select-none leading-none">
                  {step}
                </span>
                <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-stone-900 text-xl mb-2">{title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          VENDOR BENEFITS
      ==================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
                For Vendors
              </span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-stone-900 mb-4">
                Your Tradition Deserves a Modern Home
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                TasteRoots AI gives traditional food businesses everything they
                need to reach modern customers without losing what makes them
                special — including an AI guide that speaks for your product.
              </p>
              <Link
                href="/vendor"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-2xl transition-colors text-sm"
              >
                List Your Product Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: BookOpen,
                  title: 'AI Cultural Guide Included',
                  description:
                    'Every product automatically gets an AI guide that knows its story, recipes, and cultural context — no technical setup needed.',
                },
                {
                  icon: Sparkles,
                  title: 'AI-Powered Copywriting',
                  description:
                    'Auto-generate compelling product descriptions that honor your tradition in seconds.',
                },
                {
                  icon: QrCode,
                  title: 'QR Code Integration',
                  description:
                    'Link physical packaging to the AI guide — customers scan and chat from anywhere.',
                },
                {
                  icon: Users,
                  title: 'Direct Sales',
                  description:
                    'Sell without middlemen, reaching food lovers globally while keeping more of every sale.',
                },
              ].map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-amber-50 rounded-2xl p-5 border border-amber-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-amber-700" />
                  </div>
                  <h4 className="font-bold text-stone-900 text-sm mb-1.5">{title}</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          CTA BANNER
      ==================================================== */}
      <section className="py-16 bg-gradient-to-br from-stone-900 to-amber-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore Cultural Food Through AI?
          </h2>
          <p className="text-stone-400 mb-8 text-lg">
            Every product on TasteRoots AI carries a story your AI guide is ready to tell.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-10 py-4 rounded-2xl transition-colors shadow-lg"
          >
            Start Exploring
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
