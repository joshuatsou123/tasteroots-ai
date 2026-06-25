'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '@/lib/context/ProductContext';
import ProductCard from '@/components/ProductCard';

const ALL_CATEGORIES = [
  'All',
  'Condiments',
  'Beverages',
  'Pastries & Sweets',
  'Noodles & Grains',
  'Preserved Foods',
  'Snacks',
];

export default function ExplorePage() {
  const { products } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>(
    'default'
  );

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [products, search, selectedCategory, sortBy]);

  const dynamicCategories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, [products]);

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Page header */}
      <div className="bg-gradient-to-br from-stone-800 to-stone-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">
            Marketplace
          </span>
          <h1 className="mt-2 text-3xl md:text-5xl font-bold">
            Explore Traditional Foods
          </h1>
          <p className="mt-3 text-stone-400 max-w-xl mx-auto text-sm">
            Discover artisan products from small producers, each with a story,
            cultural background, and AI-powered recipe suggestions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search + Sort bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, origin, or category..."
              className="w-full pl-10 pr-10 py-3 border border-amber-200 rounded-xl bg-white text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-stone-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="border border-amber-200 rounded-xl bg-white px-3 py-3 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="default">Default order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {dynamicCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-amber-200 hover:border-amber-400 hover:text-amber-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-stone-500 mb-6">
          Showing{' '}
          <span className="font-semibold text-stone-700">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'product' : 'products'}
          {selectedCategory !== 'All' && (
            <> in <span className="font-semibold text-amber-700">{selectedCategory}</span></>
          )}
          {search && (
            <> for &ldquo;<span className="font-semibold text-amber-700">{search}</span>&rdquo;</>
          )}
        </p>

        {/* Product grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">🔍</span>
            <h3 className="text-lg font-bold text-stone-900 mb-2">No products found</h3>
            <p className="text-stone-500 text-sm mb-6">
              Try a different search term or category filter.
            </p>
            <button
              onClick={() => { setSearch(''); setSelectedCategory('All'); }}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
