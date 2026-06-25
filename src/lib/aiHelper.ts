import { Product } from '@/types';

/**
 * generateAIResponse
 *
 * Calls the /api/ai-chat route which uses the Anthropic Claude API.
 * Falls back to mock responses if the API key is not set or the call fails.
 *
 * To swap to a different provider, update /src/app/api/ai-chat/route.ts only.
 * This function signature stays the same regardless of provider.
 */
export async function generateAIResponse(
  product: Product,
  userMessage: string
): Promise<string> {
  try {
    const res = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product, message: userMessage }),
    });

    if (!res.ok) throw new Error(`API returned ${res.status}`);

    const data = await res.json();
    if (data.error) throw new Error(data.error);

    return data.response as string;
  } catch (err) {
    console.warn('AI API unavailable, using mock response:', err);
    return getMockResponse(product, userMessage);
  }
}

/**
 * generateVendorDescription
 *
 * Uses the same API route to generate product copy for the vendor form.
 */
export async function generateVendorDescription(fields: {
  productName: string;
  origin: string;
  ingredients: string;
  brandHistory: string;
  process: string;
}): Promise<string> {
  const { productName, origin, ingredients, brandHistory, process } = fields;

  const prompt = `Write a 2-sentence product description for a traditional food product with these details:
- Product name: ${productName || 'traditional product'}
- Origin: ${origin || 'a traditional region'}
- Ingredients: ${ingredients || 'traditional ingredients'}
- Brand history: ${brandHistory || 'family tradition'}
- Production process: ${process || 'traditional methods'}

The description should feel warm, culturally rich, and premium. Mention the origin and what makes this product authentic. End with who it is perfect for.`;

  try {
    const res = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product: {
          id: 'vendor-gen',
          name: productName,
          brand: '',
          origin,
          category: '',
          price: 0,
          image: '',
          emoji: '',
          bgGradient: '',
          shortDescription: '',
          ingredients: [],
          story: brandHistory,
          culturalBackground: '',
          process,
          bestUses: [],
          recipes: [],
        },
        message: prompt,
      }),
    });

    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return data.response as string;
  } catch {
    // Fallback to template-based mock
    await new Promise((r) => setTimeout(r, 700));
    const originText = origin || 'a traditional region';
    const processSnippet = process
      ? ` crafted through ${process.substring(0, 60).trim()}...`
      : ' made using time-honored methods';
    const ingredientsSnippet = ingredients
      ? ` Key ingredients include ${ingredients.substring(0, 80).trim()}.`
      : '';
    return `Slow-crafted in ${originText}, ${productName || 'this traditional product'} carries the flavor of a living food culture${processSnippet}.${ingredientsSnippet} Perfect for customers who seek authentic taste, meaningful gifts, and genuine cultural food experiences that tell a story worth sharing.`;
  }
}

// ---------------------------------------------------------------------------
// Mock fallback — used when the API key is not set or the call fails
// ---------------------------------------------------------------------------

function getMockResponse(product: Product, userMessage: string): string {
  const msg = userMessage.toLowerCase();

  if (msg.includes('gift') || msg.includes('present') || msg.includes('souvenir')) {
    return `**${product.name}** makes a wonderful gift! Sourced from ${product.origin}, it carries deep cultural meaning that most store-bought items simply cannot match. The premium craftsmanship and authentic story make it especially memorable for food lovers, expats, or anyone curious about traditional cuisine. Consider pairing it with other TasteRoots products for a curated cultural gift set.`;
  }

  if (msg.includes('recipe') || msg.includes('cook') || msg.includes('make') || msg.includes('how to use')) {
    const recipe = product.recipes[0];
    if (recipe) {
      const steps = recipe.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
      return `Here is a great recipe to start with: **${recipe.name}**\n\n${recipe.description}\n\n**Steps:**\n${steps}\n\nWould you like another recipe idea?`;
    }
    return `**${product.name}** is incredibly versatile. Some great uses: ${product.bestUses.join(', ')}. Would you like a specific recipe?`;
  }

  if (msg.includes('special') || msg.includes('unique') || msg.includes('different') || msg.includes('cultural story') || msg.includes('story')) {
    return `What makes **${product.name}** truly special is its heritage.\n\n${product.culturalBackground.substring(0, 250)}...\n\nThis dedication to tradition means every package carries generations of culinary wisdom. No mass-produced alternative can replicate that depth.`;
  }

  if (msg.includes('ingredient') || msg.includes('contain') || msg.includes('made of')) {
    return `**${product.name}** contains: **${product.ingredients.join(', ')}**.\n\nAll ingredients are carefully sourced to maintain the authentic flavor profile. The recipe has been refined over generations for the perfect balance. Any specific ingredient you would like to know more about?`;
  }

  if (msg.includes('cultur') || msg.includes('histor') || msg.includes('origin') || msg.includes('where')) {
    return `**${product.name}** has deep roots in ${product.origin}.\n\n${product.culturalBackground}\n\nThis cultural connection is exactly what TasteRoots AI is about — preserving food heritage and making it accessible worldwide.`;
  }

  if (msg.includes('price') || msg.includes('worth') || msg.includes('value')) {
    return `At **$${product.price.toFixed(2)}**, ${product.name} offers exceptional value for what you are getting. Unlike supermarket alternatives, this is authentically crafted in ${product.origin} using traditional methods. The production process — ${product.process.substring(0, 100)}... — is labor-intensive and time-honored. Think of it as investing in a genuine culinary experience.`;
  }

  // Default
  return `I am your AI Cultural Guide for **${product.name}** from ${product.origin}.\n\n${product.shortDescription}\n\nI can help you explore the cultural history, authentic recipes, gifting ideas, and what makes this product truly special. What would you like to know?`;
}
