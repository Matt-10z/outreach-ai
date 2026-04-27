import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { leads, product, tone } = await req.json();

    if (!leads?.length) return NextResponse.json({ error: 'No leads provided' }, { status: 400 });
    if (!product) return NextResponse.json({ error: 'No product description' }, { status: 400 });

    const toneGuide = {
      professional: 'formal, respectful, business-appropriate',
      casual: 'friendly, conversational, approachable',
      bold: 'direct, confident, punchy — get straight to the value',
    }[tone as string] || 'professional';

    const emails = await Promise.all(
      leads.map(async (lead: { name: string; company: string; email: string; role?: string }) => {
        const prompt = `Write a cold outreach email for the following:

Lead: ${lead.name}${lead.role ? `, ${lead.role}` : ''} at ${lead.company}
Product/Service: ${product}
Tone: ${toneGuide}

Rules:
- Subject line should be specific and curiosity-inducing (not generic)
- Email body should be 3-4 short paragraphs max
- Personalize it to their company/role
- End with a clear, low-friction CTA (e.g. "Worth a 15-min call?")
- Include a one-line unsubscribe notice at the bottom
- Do NOT use their first name in the subject line

Respond in this exact JSON format:
{
  "subject": "...",
  "body": "..."
}`;

        const message = await client.messages.create({
          model: 'claude-sonnet-4-6',
          max_tokens: 600,
          messages: [{ role: 'user', content: prompt }],
        });

        const text = message.content[0].type === 'text' ? message.content[0].text : '';
        const clean = text.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(clean);

        return {
          lead,
          subject: parsed.subject,
          body: parsed.body,
          status: 'pending',
        };
      })
    );

    return NextResponse.json({ emails });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate emails' },
      { status: 500 }
    );
  }
}
