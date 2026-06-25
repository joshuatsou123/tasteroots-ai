import Link from 'next/link';
import { Leaf, Heart } from 'lucide-react';

const EXPLORE_LINKS = [
  { href: '/explore',                       label: 'Browse Products'     },
  { href: '/explore?category=Condiments',   label: 'Condiments'          },
  { href: '/explore?category=Beverages',    label: 'Teas & Beverages'    },
  { href: '/explore?category=Pastries+%26+Sweets', label: 'Pastries & Sweets' },
];

const PLATFORM_LINKS = [
  { href: '/vendor', label: 'List Your Product' },
  { href: '/about',  label: 'About TasteRoots'  },
  { href: '/about',  label: 'Our Mission'        },
];

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-amber-600 text-white p-1.5 rounded-lg">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white">
                TasteRoots <span className="text-amber-400">AI</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs">
              TasteRoots AI helps traditional food businesses modernize without
              losing their identity — combining e-commerce, AI storytelling, and
              recipe recommendations for local food brands.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {EXPLORE_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-2">
              {PLATFORM_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} TasteRoots AI. All rights reserved. MVP Demo.
          </p>
          <p className="text-xs text-stone-500 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-amber-500 fill-amber-500" /> for
            traditional food culture
          </p>
        </div>
      </div>
    </footer>
  );
}
