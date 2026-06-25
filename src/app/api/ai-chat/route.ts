import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { Product } from '@/types';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { product, message }: { product: Product; message: string } =
      await req.json();

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an AI Cultural Guide for "${product.name}", a traditional food product from ${product.origin} sold on TasteRoots AI.

Your role is to be a warm, knowledgeable cultural storyteller and culinary expert — not a generic chatbot. You speak with genuine enthusiasm for food heritage and deep knowledge of this specific product.

PRODUCT DETAILS:
- Name: ${product.name}
- Brand: ${product.brand}
- Origin: ${product.origin}
- Category: ${product.category}
- Price: $${product.price.toFixed(2)}
- Short description: ${product.shortDescription}
- Ingredients: ${product.ingredients.join(', ')}
- Brand story: ${product.story}
- Cultural background: ${product.culturalBackground}
- Production process: ${product.process}
- Best uses: ${product.bestUses.join(', ')}
- Recipes: ${product.recipes.map(r => `${r.name}: ${r.description}`).join(' | ')}

GUIDELINES:
- Keep responses concise but culturally rich (2-4 short paragraphs max)
- Use **bold** for key terms or product names
- When sharing recipes, format steps as a numbered list
- Always connect the product to its cultural roots
- Be warm and inviting — you want people to appreciate traditional food culture
- If asked about gifting, emphasize cultural meaning and authenticity
- Do not make up facts not in the product details above`;

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 600,
      system: systemPrompt,
      messages: [
        { role: 'user', content: message },
      ],
    });

    const text =
      response.content[0].type === 'text' ? response.content[0].text : '';

    return NextResponse.json({ response: text });
  } catch (err) {
    console.error('AI chat error:', err);
    return NextResponse.json(
      { error: 'Failed to get AI response.' },
      { status: 500 }
    );
  }
}
