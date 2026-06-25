'use client';

import { useState } from 'react';
import { Sparkles, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { useProducts } from '@/lib/context/ProductContext';
import { generateVendorDescription } from '@/lib/aiHelper';

interface FormState {
  businessName: string;
  productName: string;
  category: string;
  origin: string;
  price: string;
  ingredients: string;
  brandHistory: string;
  productStory: string;
  process: string;
  recipes: string;
  imageUrl: string;
  contactEmail: string;
}

const INITIAL_FORM: FormState = {
  businessName: '',
  productName: '',
  category: '',
  origin: '',
  price: '',
  ingredients: '',
  brandHistory: '',
  productStory: '',
  process: '',
  recipes: '',
  imageUrl: '',
  contactEmail: '',
};

const CATEGORIES = [
  'Condiments',
  'Beverages',
  'Pastries & Sweets',
  'Noodles & Grains',
  'Preserved Foods',
  'Snacks',
  'Other',
];

const BG_GRADIENTS = [
  'from-amber-400 to-orange-500',
  'from-emerald-400 to-teal-600',
  'from-yellow-400 to-pink-400',
  'from-red-400 to-orange-600',
  'from-yellow-300 to-amber-500',
  'from-purple-500 to-indigo-700',
  'from-rose-400 to-pink-600',
];

function Field({
  label,
  required,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-stone-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-stone-400 mt-1">{hint}</p>}
    </div>
  );
}

const inputCls =
  'w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition bg-white';

const textareaCls =
  'w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition bg-white resize-none';

export default function VendorForm() {
  const { addProduct } = useProducts();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function set(key: keyof FormState) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
    };
  }

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.businessName.trim()) next.businessName = 'Business name is required.';
    if (!form.productName.trim())  next.productName  = 'Product name is required.';
    if (!form.category)            next.category     = 'Please select a category.';
    if (!form.origin.trim())       next.origin       = 'Origin is required.';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      next.price = 'Enter a valid price.';
    if (!form.contactEmail.trim() || !form.contactEmail.includes('@'))
      next.contactEmail = 'Enter a valid email.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleGenerateAI() {
    if (!form.productName && !form.origin) return;
    setAiLoading(true);
    try {
      const generated = await generateVendorDescription({
        productName: form.productName,
        origin: form.origin,
        ingredients: form.ingredients,
        brandHistory: form.brandHistory,
        process: form.process,
      });
      setForm((prev) => ({ ...prev, productStory: generated }));
    } catch {
      // silently fail
    } finally {
      setAiLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const newProduct: Product = {
      id: `vendor-${Date.now()}`,
      name: form.productName.trim(),
      category: form.category,
      origin: form.origin.trim(),
      price: parseFloat(form.price),
      image: form.imageUrl.trim(),
      emoji: '🛒',
      bgGradient: BG_GRADIENTS[Math.floor(Math.random() * BG_GRADIENTS.length)],
      brand: form.businessName.trim(),
      shortDescription: form.productStory.trim() || `${form.productName} from ${form.origin}.`,
      ingredients: form.ingredients
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      story: form.brandHistory.trim() || 'A traditional product crafted with care.',
      culturalBackground: `${form.productName} originates from ${form.origin}, carrying the rich tradition of local food culture.`,
      process: form.process.trim() || 'Made using traditional methods.',
      bestUses: [],
      recipes: form.recipes.trim()
        ? [
            {
              name: 'Suggested Recipe',
              description: form.recipes.trim(),
              steps: ['Follow the recipe as described by the vendor.'],
            },
          ]
        : [],
      isVendorAdded: true,
      contactEmail: form.contactEmail.trim(),
    };

    addProduct(newProduct);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-6 animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900">
          Your product has been listed!
        </h2>
        <p className="text-stone-600 max-w-sm leading-relaxed">
          Your traditional food product has been listed on TasteRoots AI. It is
          now visible in the Explore marketplace.
        </p>
        <div className="flex gap-3">
          <a
            href="/explore"
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            View in Marketplace
          </a>
          <button
            onClick={() => { setForm(INITIAL_FORM); setSubmitted(false); }}
            className="border border-amber-200 text-amber-700 hover:bg-amber-50 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            List Another Product
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Section: Business Info */}
      <section className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm space-y-5">
        <h2 className="font-bold text-stone-900 text-lg border-b border-amber-50 pb-3">
          Business Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Business Name" required>
            <input
              type="text"
              value={form.businessName}
              onChange={set('businessName')}
              placeholder="e.g. Chen Family Brewery"
              className={inputCls}
            />
            {errors.businessName && (
              <ErrorMsg msg={errors.businessName} />
            )}
          </Field>

          <Field label="Contact Email" required>
            <input
              type="email"
              value={form.contactEmail}
              onChange={set('contactEmail')}
              placeholder="hello@yourfarm.com"
              className={inputCls}
            />
            {errors.contactEmail && (
              <ErrorMsg msg={errors.contactEmail} />
            )}
          </Field>
        </div>
      </section>

      {/* Section: Product Info */}
      <section className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm space-y-5">
        <h2 className="font-bold text-stone-900 text-lg border-b border-amber-50 pb-3">
          Product Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Product Name" required>
            <input
              type="text"
              value={form.productName}
              onChange={set('productName')}
              placeholder="e.g. Handmade Miso Paste"
              className={inputCls}
            />
            {errors.productName && <ErrorMsg msg={errors.productName} />}
          </Field>

          <Field label="Category" required>
            <select
              value={form.category}
              onChange={set('category')}
              className={inputCls}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.category && <ErrorMsg msg={errors.category} />}
          </Field>

          <Field label="Origin / Location" required hint="City, Region, Country">
            <input
              type="text"
              value={form.origin}
              onChange={set('origin')}
              placeholder="e.g. Tainan, Taiwan"
              className={inputCls}
            />
            {errors.origin && <ErrorMsg msg={errors.origin} />}
          </Field>

          <Field label="Price (USD)" required>
            <input
              type="number"
              value={form.price}
              onChange={set('price')}
              placeholder="19.99"
              min="0.01"
              step="0.01"
              className={inputCls}
            />
            {errors.price && <ErrorMsg msg={errors.price} />}
          </Field>
        </div>

        <Field
          label="Ingredients"
          hint="Comma-separated list — e.g. Black soybeans, Sea salt, Water"
        >
          <input
            type="text"
            value={form.ingredients}
            onChange={set('ingredients')}
            placeholder="Black soybeans, Sea salt, Mountain water..."
            className={inputCls}
          />
        </Field>

        <Field label="Product Image URL" hint="Leave blank to use a default placeholder">
          <input
            type="url"
            value={form.imageUrl}
            onChange={set('imageUrl')}
            placeholder="https://example.com/product-photo.jpg"
            className={inputCls}
          />
        </Field>
      </section>

      {/* Section: Story & Details */}
      <section className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-amber-50 pb-3">
          <h2 className="font-bold text-stone-900 text-lg">
            Story & Details
          </h2>
          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={aiLoading || (!form.productName && !form.origin)}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm"
          >
            {aiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            Generate with AI
          </button>
        </div>

        <Field
          label="Brand History"
          hint="Tell the story of your business and how it began"
        >
          <textarea
            rows={3}
            value={form.brandHistory}
            onChange={set('brandHistory')}
            placeholder="Our family has been crafting this product for three generations..."
            className={textareaCls}
          />
        </Field>

        <Field
          label="Product Story"
          hint="Describe what makes your product special — AI can generate this for you"
        >
          <textarea
            rows={4}
            value={form.productStory}
            onChange={set('productStory')}
            placeholder="Click 'Generate with AI' to auto-generate from your other fields, or write your own..."
            className={textareaCls}
          />
        </Field>

        <Field
          label="How It's Made"
          hint="Describe the traditional production process"
        >
          <textarea
            rows={3}
            value={form.process}
            onChange={set('process')}
            placeholder="Fermented in earthen jars for 180 days under the open sky..."
            className={textareaCls}
          />
        </Field>

        <Field
          label="Suggested Recipes"
          hint="Share one or more ways customers can use your product"
        >
          <textarea
            rows={3}
            value={form.recipes}
            onChange={set('recipes')}
            placeholder="Great in stir-fries, noodle soups, or as a dipping sauce for dumplings..."
            className={textareaCls}
          />
        </Field>
      </section>

      <button
        type="submit"
        className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-2xl transition-colors text-base shadow-md"
      >
        List My Product on TasteRoots AI
      </button>
    </form>
  );
}

function ErrorMsg({ msg }: { msg: string }) {
  return (
    <p className="flex items-center gap-1 text-xs text-red-600 mt-1">
      <AlertCircle className="w-3 h-3" />
      {msg}
    </p>
  );
}
