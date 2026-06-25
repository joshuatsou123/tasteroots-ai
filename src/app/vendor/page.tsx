import { Sparkles, Globe, QrCode, ShoppingBag, BarChart3, CheckCircle } from 'lucide-react';
import VendorForm from '@/components/VendorForm';

const BENEFITS = [
  {
    icon: Globe,
    title: 'Global Reach',
    description:
      'Your products reach food lovers, expats, and curious culinary explorers worldwide — not just local customers.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Copy',
    description:
      'Generate compelling product descriptions, cultural stories, and recipe suggestions automatically using AI.',
  },
  {
    icon: QrCode,
    title: 'QR Code Integration',
    description:
      'Link your physical packaging to a rich digital experience — recipes, stories, and AI assistance on scan.',
  },
  {
    icon: ShoppingBag,
    title: 'Direct Sales',
    description:
      'Sell directly to customers without middlemen, keeping a larger share of every transaction.',
  },
  {
    icon: BarChart3,
    title: 'Vendor Dashboard',
    description:
      'Track views, orders, and customer engagement with your products (coming in next platform update).',
  },
  {
    icon: CheckCircle,
    title: 'Free to List',
    description:
      'Listing your product is completely free for the MVP. No upfront fees, no hidden costs.',
  },
];

export default function VendorPage() {
  return (
    <div className="min-h-screen bg-amber-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-600 to-orange-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            For Traditional Food Vendors
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            List Your Traditional Food Product
          </h1>
          <p className="text-amber-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Give your traditional food business a modern home. TasteRoots AI
            helps you tell your story, reach new customers, and sell directly
            online — without losing what makes you authentic.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Form — left 2/3 */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-2">
                Product Listing Form
              </h2>
              <p className="text-stone-500 text-sm">
                Fill in your product details below. Use the{' '}
                <span className="font-semibold text-amber-700">
                  &quot;Generate with AI&quot;
                </span>{' '}
                button to auto-create a product description from your inputs.
              </p>
            </div>

            <VendorForm />
          </div>

          {/* Sidebar — right 1/3 */}
          <div className="space-y-6">

            {/* Benefits */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
              <h3 className="font-bold text-stone-900 text-lg mb-5">
                Why List on TasteRoots AI?
              </h3>
              <div className="space-y-5">
                {BENEFITS.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-3">
                    <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-900 text-sm mb-0.5">
                        {title}
                      </h4>
                      <p className="text-stone-500 text-xs leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How the AI works */}
            <div className="bg-gradient-to-br from-amber-600 to-orange-600 text-white rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-base">How AI Copywriting Works</h3>
              </div>
              <ol className="space-y-3 text-sm text-amber-100">
                <li className="flex gap-2">
                  <span className="font-black text-amber-200 flex-shrink-0">1.</span>
                  Fill in your product name, origin, and ingredients.
                </li>
                <li className="flex gap-2">
                  <span className="font-black text-amber-200 flex-shrink-0">2.</span>
                  Click &quot;Generate with AI&quot; in the Story section.
                </li>
                <li className="flex gap-2">
                  <span className="font-black text-amber-200 flex-shrink-0">3.</span>
                  AI generates a culturally-rich description from your inputs.
                </li>
                <li className="flex gap-2">
                  <span className="font-black text-amber-200 flex-shrink-0">4.</span>
                  Edit, refine, and submit your listing.
                </li>
              </ol>
              <p className="text-xs text-amber-200 mt-4">
                Using mock AI for MVP. Connect to GPT-4 or Claude via{' '}
                <code className="font-mono bg-white/20 px-1 rounded">
                  generateVendorDescription()
                </code>
                {' '}in{' '}
                <code className="font-mono bg-white/20 px-1 rounded">
                  utils/aiHelper.ts
                </code>
              </p>
            </div>

            {/* What happens next */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-stone-500">
                What Happens After Submission
              </h3>
              <div className="space-y-3">
                {[
                  { emoji: '✅', text: 'Product added to the marketplace immediately (demo mode)' },
                  { emoji: '🤖', text: 'AI assistant activated on your product page' },
                  { emoji: '🛒', text: 'Customers can add your product to cart right away' },
                  { emoji: '📱', text: 'QR code experience available on full launch' },
                ].map(({ emoji, text }) => (
                  <div key={text} className="flex items-start gap-2 text-sm text-stone-600">
                    <span className="flex-shrink-0">{emoji}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
