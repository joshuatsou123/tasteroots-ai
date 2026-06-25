# Project Notes — Taste Roots AI

## Overview
Taste Roots AI is an AI-powered platform for traditional food businesses built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and the Anthropic Claude API.

---

## Architecture Decisions

### Why Next.js App Router (not Pages Router)?
- App Router enables server components and React Server Components (RSC), which means the Anthropic SDK runs on the server natively — no client-side API key exposure.
- The `/api/ai-chat/route.ts` route handler keeps the API key server-side at all times.

### Why no backend / database?
This is an MVP. State is managed via:
- **React Context** — cart state, product state (in-memory)
- **localStorage** — cart persistence and vendor-added products across page refreshes

For a production build, replace these with a real database (Supabase, PlanetScale, etc.) and auth layer.

### AI Integration Pattern
All AI calls flow through a single entry point:
1. **Client component** calls `generateAIResponse()` or `generateVendorDescription()` in `src/lib/aiHelper.ts`
2. `aiHelper.ts` calls the `/api/ai-chat` API route (POST)
3. The API route calls the Anthropic Claude API server-side
4. If the API call fails (no key, network error), `aiHelper.ts` falls back to keyword-based mock responses — the UI never breaks

To swap AI providers: only edit `src/app/api/ai-chat/route.ts`.

---

## Key Files

| File | Purpose |
|------|---------|
| `src/app/api/ai-chat/route.ts` | Server-side Anthropic API call |
| `src/lib/aiHelper.ts` | Client-side AI helper + mock fallback |
| `src/lib/context/CartContext.tsx` | Shopping cart state + localStorage |
| `src/lib/context/ProductContext.tsx` | Product catalog + vendor product merging |
| `src/data/products.ts` | 6 Taiwanese demo products with full cultural data |
| `src/types/index.ts` | TypeScript interfaces (Product, CartItem, ChatMessage) |

---

## Known Issues / Deferred Work

- `npm audit` reports Next.js 14.x vulnerabilities; patching fully requires upgrading to Next.js 15+ (breaking change)
- No authentication system — vendor form adds products without any auth
- No payment processing — cart checkout is a demo modal only
- Product images are placeholder URLs (Unsplash / placeholder.com)

---

## Dev Notes

- Uses `experimental.serverComponentsExternalPackages: ['@anthropic-ai/sdk']` in `next.config.js` to prevent webpack from bundling the Anthropic SDK (it is a Node.js-only module)
- All JSX comments use ASCII characters only — the SWC Rust-based compiler rejects Unicode box-drawing characters (U+2500 series) in JSX source files
