# Taste Roots AI

**An AI-powered platform designed to help traditional food businesses survive and grow in the modern digital era.**

---

## What Is Taste Roots?

Taste Roots is a full-stack web application that combines cultural storytelling, product discovery, AI assistance, and e-commerce concepts to help customers learn about traditional food products and support the businesses behind them.

Every product on Taste Roots comes with an **AI Cultural Guide** — a conversational assistant powered by Anthropic Claude that knows the product's history, authentic recipes, cultural background, and what makes it genuinely different from mass-produced alternatives.

---

## The Problem

Millions of traditional food businesses — family-run soy sauce breweries, hand-rolled noodle makers, generations-old tea farms — are being displaced by industrial alternatives. They produce superior products, but they lack the digital tools, storytelling infrastructure, and discovery platforms to compete.

Meanwhile, modern consumers *want* authentic products. They want to know where their food comes from, who made it, and why it matters. But there is no good way to find that story.

**Taste Roots AI bridges that gap.**

---

## Why I Built This

I wanted to explore the intersection of AI, cultural preservation, and e-commerce. Most food platforms treat products as commodities. I was interested in what happens when you make the *story* the product — when an AI becomes a cultural storyteller rather than a generic chatbot.

This project let me build end-to-end: Next.js API routes, React Context state management, TypeScript interfaces, Tailwind CSS design, and live Anthropic Claude API integration — all in one coherent application.

---

## Main Features

- **AI Cultural Guide** — Each product page has an embedded AI assistant that answers questions about cultural history, authentic recipes, gifting advice, and what makes the product special. Built on Anthropic Claude (`claude-sonnet-4-6`).
- **Traditional Food Marketplace** — Browse and search 6 curated Taiwanese products (Soy Sauce, Oolong Tea, Pineapple Cake, Chili Sauce, Rice Noodles, Fermented Black Bean Paste) with full cultural storytelling pages.
- **Cultural Storytelling Pages** — Each product has tabs for Cultural Roots, Brand Story, Ingredients, Production Process, and authentic Recipes.
- **Shopping Cart** — Add products, manage quantities, and simulate checkout (cart persists in localStorage).
- **Vendor Onboarding** — Traditional food vendors can submit their products via a form, with an **AI Description Generator** that turns raw product details into polished copy automatically.
- **Modern UI** — Dark, premium aesthetic built with Tailwind CSS. Designed to feel like a curated artisan marketplace, not a generic store.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Provider | Anthropic Claude API (`claude-sonnet-4-6`) |
| State Management | React Context + localStorage |
| Icons | Lucide React |
| Font | Inter (Google Fonts) |
| Deployment-ready | Vercel |

---

## Folder Structure

```
tasteroots-ai/
├── .env.example                  # Environment variable template
├── .gitignore
├── next.config.js                # Next.js config (Anthropic SDK server-only)
├── package.json
├── tailwind.config.js
├── tsconfig.json
│
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── layout.tsx            # Root layout (providers, nav, footer)
│   │   ├── page.tsx              # Homepage
│   │   ├── about/page.tsx        # About page
│   │   ├── cart/page.tsx         # Cart page
│   │   ├── explore/page.tsx      # Product marketplace
│   │   ├── vendor/page.tsx       # Vendor onboarding
│   │   ├── product/[id]/page.tsx # Dynamic product detail + AI chat
│   │   └── api/
│   │       └── ai-chat/route.ts  # Server-side Anthropic API route
│   │
│   ├── components/               # Reusable UI components
│   │   ├── AIChatBox.tsx         # AI chat widget (core feature)
│   │   ├── CartDrawer.tsx        # Slide-in cart drawer
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   └── VendorForm.tsx        # Vendor submission + AI copy gen
│   │
│   ├── lib/                      # Business logic and utilities
│   │   ├── aiHelper.ts           # AI call wrapper + mock fallback
│   │   └── context/
│   │       ├── CartContext.tsx   # Cart state (localStorage-backed)
│   │       └── ProductContext.tsx # Product catalog + vendor products
│   │
│   ├── data/
│   │   └── products.ts           # 6 demo products with full cultural data
│   │
│   ├── styles/
│   │   └── globals.css           # Tailwind base + custom styles
│   │
│   └── types/
│       └── index.ts              # TypeScript interfaces
│
├── public/
│   ├── images/                   # Product images (add your own)
│   └── assets/                   # Logos, icons, favicons
│
├── docs/
│   ├── project_notes.md          # Architecture decisions, key files
│   ├── product_vision.md         # Problem statement, user personas
│   └── future_features.md        # Roadmap and technical improvements
│
└── screenshots/                  # Demo screenshots for README / portfolio
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (check with `node --version`)
- An Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com/settings/keys))

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/tasteroots-ai.git
cd tasteroots-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Open `.env.local` and replace the placeholder with your real Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-api03-...your-key-here...
```

> **Note:** The app runs fully without an API key — it falls back to intelligent mock responses. Add the key when you want live Claude-powered answers.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How the AI Integration Works

```
User message (browser)
    |
    v
src/lib/aiHelper.ts          -- client-side, calls POST /api/ai-chat
    |
    v
src/app/api/ai-chat/route.ts -- server-side route (API key never leaves server)
    |
    v
Anthropic Claude API         -- claude-sonnet-4-6, product-specific system prompt
    |
    v
Response returned to AIChatBox.tsx
```

**To swap AI providers:** edit only `src/app/api/ai-chat/route.ts`. The `aiHelper.ts` function signature stays the same regardless of provider.

---

## Screenshots

> Add screenshots to the `screenshots/` folder and link them here.

| Homepage | Product Detail + AI Chat | Vendor Form |
|----------|--------------------------|-------------|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

---

## Future Improvements

See [`docs/future_features.md`](docs/future_features.md) for the full roadmap. Highlights:

- **Stripe payment integration** — real checkout flow
- **Vendor authentication** — NextAuth.js / Clerk accounts
- **Real database** — Supabase (Postgres + Storage) to replace localStorage
- **Multi-turn AI memory** — pass full conversation history to Claude
- **Multilingual support** — Traditional Chinese, Japanese, Korean
- **AI-generated product photos** — from vendor text descriptions
- **Semantic search** — vector search with pgvector or Algolia
- **Gift set builder** — curate themed gift boxes with AI-generated messages
- **Mobile app** — React Native companion

---

## What I Learned

- **Next.js App Router architecture** — how server components, client components, and API routes work together; why `serverComponentsExternalPackages` is needed for Node.js-only SDKs
- **AI integration patterns** — building a clean fallback chain (real API → mock) so the UI never breaks; keeping API keys server-side via route handlers
- **React Context at scale** — when localStorage-backed context is good enough vs. when you need a real backend
- **TypeScript discipline** — designing shared interfaces (`Product`, `CartItem`, `ChatMessage`) that keep the full codebase type-safe
- **Tailwind CSS design system** — building a consistent warm amber/stone palette that feels premium without a design tool
- **Security hygiene** — why `.env.local` must never be committed; how the App Router's server/client boundary naturally prevents API key exposure

---

## License

MIT — feel free to fork, adapt, and build on this.

---

*Built with Next.js 14, TypeScript, Tailwind CSS, and the Anthropic Claude API.*
