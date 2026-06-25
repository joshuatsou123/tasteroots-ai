# Future Features Roadmap — Taste Roots AI

This document tracks planned features beyond the current MVP.

---

## Phase 2 — Core Platform (Next 3 months)

### Payment Integration
- [ ] Integrate Stripe Checkout for real transactions
- [ ] Support one-time purchases and vendor subscriptions
- [ ] Order history and receipt emails

### Real Authentication
- [ ] Vendor accounts with email/password (NextAuth.js or Clerk)
- [ ] Customer accounts with order history
- [ ] Admin panel for approving vendor-submitted products
- [ ] Vendor dashboard: product analytics, order notifications

### Real Database
- [ ] Replace localStorage with Supabase (Postgres + Storage)
- [ ] Product images stored in Supabase Storage (replace Unsplash placeholders)
- [ ] Order records, review system

---

## Phase 3 — AI Features Expansion

### Smarter AI Guide
- [ ] Multi-turn conversation memory (pass full chat history to Claude, not just last message)
- [ ] Personalization: AI remembers your flavor preferences across sessions
- [ ] AI-powered pairings: "Products that go well with this"
- [ ] AI-generated recipe videos (via text-to-image or external API)

### AI Vendor Tools
- [ ] AI-generated product photos from text description
- [ ] Auto-translated product descriptions (Traditional Chinese, Japanese, Korean, etc.)
- [ ] AI-suggested pricing based on market data
- [ ] AI storytelling coach: helps vendors improve their submitted story

### Recommendation Engine
- [ ] "Customers who viewed this also bought..." (collaborative filtering)
- [ ] Cultural region recommendations: "Explore more from Tainan"
- [ ] Seasonal recommendations (e.g., traditional New Year foods)

---

## Phase 4 — Discovery and Community

### Search Improvements
- [ ] Semantic search (vector search via pgvector or Algolia)
- [ ] Filter by: region, dietary restrictions (vegan/gluten-free), price, fermented/non-fermented
- [ ] Map-based discovery: explore products by geographic origin

### Community Features
- [ ] Verified customer reviews with AI moderation
- [ ] "Ask the community" forum per product
- [ ] Cultural recipe sharing — community-submitted recipes using platform products
- [ ] Vendor blog / story updates

### Gifting Tools
- [ ] Gift set builder: curate 3-5 products into a themed gift box
- [ ] AI-generated gift message personalized to the recipient
- [ ] QR code card that links to the cultural story (physical + digital)
- [ ] Subscription box: "Discover a new traditional food region every month"

---

## Phase 5 — International Scale

### Multilingual Support
- [ ] Full i18n for Traditional Chinese, Simplified Chinese, Japanese, Korean, Spanish
- [ ] AI cultural guide responds in user's preferred language
- [ ] Vendor content auto-translated

### Global Vendor Network
- [ ] Expand beyond Taiwanese products to: Japan, Korea, Mexico, India, Italy, etc.
- [ ] Regional vendor partnerships
- [ ] Cross-cultural pairing suggestions: "Taiwanese soy sauce + Japanese ramen"

### Mobile App
- [ ] React Native app
- [ ] Push notifications for new products from followed vendors
- [ ] Offline recipe viewer

---

## Technical Debt / Improvements

- [ ] Upgrade to Next.js 15+ (resolve remaining npm audit vulnerabilities)
- [ ] Add unit tests for `aiHelper.ts` mock fallback logic
- [ ] Add E2E tests for cart and vendor form flows (Playwright)
- [ ] Implement proper error boundary components
- [ ] Add OpenGraph / Twitter card metadata for all product pages
- [ ] Lighthouse performance audit and image optimization
- [ ] Rate limiting on `/api/ai-chat` to prevent API abuse
