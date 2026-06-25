import Link from 'next/link';
import { Heart, Globe, Sparkles, QrCode, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-amber-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">
            Our Mission
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Preserving Food Culture
            <br />
            <span className="text-amber-400">Through Technology</span>
          </h1>
          <p className="mt-5 text-stone-300 text-lg max-w-2xl mx-auto leading-relaxed">
            TasteRoots AI helps traditional food businesses modernize without
            losing their identity — combining e-commerce, AI storytelling, and
            recipe recommendations.
          </p>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
                Who We Are
              </span>
              <h2 className="mt-2 text-3xl font-bold text-stone-900 mb-5">
                The Problem We&apos;re Solving
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed text-sm">
                <p>
                  Thousands of traditional food businesses — family-run fermentaries,
                  mountain tea farms, village bakeries — carry centuries of culinary
                  heritage. But they&apos;re invisible online. Mass-market brands dominate
                  search results. Younger and international customers never discover
                  them.
                </p>
                <p>
                  TasteRoots AI gives these businesses a platform that matches their
                  quality: premium product pages with rich cultural storytelling, AI
                  assistants that help customers explore unfamiliar ingredients, and
                  recipe suggestions that make traditional foods part of everyday
                  cooking.
                </p>
                <p>
                  We believe that when you buy a jar of 180-day fermented soy sauce
                  from a three-generation Taiwanese family, you deserve to know the
                  story behind it — and the AI to help you use it well.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🫙', label: 'Artisan Producers', value: '50+' },
                { emoji: '🌍', label: 'Cultural Regions', value: '12+' },
                { emoji: '🍽️', label: 'Recipes Shared', value: '200+' },
                { emoji: '❤️', label: 'Traditions Preserved', value: '∞' },
              ].map(({ emoji, label, value }) => (
                <div
                  key={label}
                  className="bg-amber-50 rounded-2xl p-5 text-center border border-amber-100"
                >
                  <div className="text-3xl mb-2">{emoji}</div>
                  <div className="text-2xl font-bold text-amber-700">{value}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform features */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
              The Platform
            </span>
            <h2 className="mt-2 text-3xl font-bold text-stone-900">
              What TasteRoots AI Offers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Globe,
                title: 'Cultural Marketplace',
                description:
                  'A curated online store where every product page reads like a cultural journey, not a generic listing.',
              },
              {
                icon: Sparkles,
                title: 'AI Storytelling',
                description:
                  'Machine intelligence helps small producers generate professional, culturally-rich product descriptions automatically.',
              },
              {
                icon: Heart,
                title: 'Recipe Engine',
                description:
                  'AI-powered recipe suggestions and a product assistant that guides customers through unfamiliar ingredients.',
              },
              {
                icon: QrCode,
                title: 'QR Code Experiences',
                description:
                  'Scan a QR code on physical packaging to access the product story, recipes, and AI help — the physical and digital connected.',
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm"
              >
                <div className="w-11 h-11 bg-amber-600 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-stone-900 text-base mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">
              Our Values
            </span>
            <h2 className="mt-2 text-3xl font-bold text-stone-900">
              What We Stand For
            </h2>
          </div>

          <div className="space-y-5">
            {[
              {
                title: 'Authenticity Over Convenience',
                body: 'We will always prioritize real, traditional methods over industrialized shortcuts. Every product on TasteRoots AI has a genuine story.',
              },
              {
                title: 'Cultural Respect',
                body: 'We treat food culture with the reverence it deserves. Our AI helps tell stories, but the heart of every product is the human and cultural tradition behind it.',
              },
              {
                title: 'Direct Relationships',
                body: 'Our platform is built to connect buyers directly with small producers, ensuring more of every sale reaches the people who make these foods.',
              },
              {
                title: 'Preservation Through Commerce',
                body: "We believe the best way to preserve food culture is to make it commercially viable. When traditional businesses thrive, their traditions survive.",
              },
            ].map(({ title, body }) => (
              <div
                key={title}
                className="flex gap-4 bg-amber-50 rounded-2xl p-5 border border-amber-100"
              >
                <div className="w-2 flex-shrink-0 bg-amber-600 rounded-full" />
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">{title}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the TasteRoots Community</h2>
          <p className="text-amber-100 mb-8">
            Whether you&apos;re a food lover or a traditional producer, there&apos;s a
            place for you here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/explore"
              className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 font-bold px-8 py-4 rounded-2xl hover:bg-amber-50 transition-colors"
            >
              Explore Foods
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/vendor"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors"
            >
              List Your Product
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
