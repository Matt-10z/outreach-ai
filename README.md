# OutreachAI 🤖✉️

> AI-powered cold email campaigns. Paste leads, describe your offer, send personalized emails — automatically.

🔗 **[Live Demo](#)** — coming soon

## Why I Built This

Cold outreach is broken. Sales reps spend hours manually writing emails that feel generic anyway. I built OutreachAI to solve this — paste a CSV of leads, describe what you're selling, and Claude AI writes a unique, personalized email for every single contact. Then sends them all with one click.

## Features

- **AI email writing** — Claude writes personalized emails per lead using their name, company, and role
- **CSV lead import** — paste any CSV with name, company, email, role
- **Tone control** — professional, casual, or bold
- **One-click send** — powered by Resend API
- **Campaign dashboard** — track sent emails and estimated revenue
- **Credits system** — pay per email, not per seat

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | Claude API (Anthropic) |
| Email Sending | Resend |
| Payments | Stripe |
| Deployment | Vercel |

## Getting Started

```bash
git clone https://github.com/Matt-10z/outreachai
cd outreachai
npm install
```

Create a `.env.local` file:
```
ANTHROPIC_API_KEY=your_key
RESEND_API_KEY=your_key
STRIPE_SECRET_KEY=your_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_key
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## How It Works

1. User pastes a CSV of leads (name, company, email, role)
2. User describes their product/service and picks a tone
3. `/api/generate` calls Claude API to write a personalized email per lead
4. User previews each email before sending
5. `/api/send` fires each email through Resend
6. Dashboard tracks sent count and estimated revenue

## Business Model

- **$0.10–$0.25 per email sent** (pay-per-use credits)
- API cost: ~$0.003 per email (Claude) — 97%+ margin
- Target: B2B sales teams, agencies, founders doing outreach

## Roadmap

- [ ] Auto lead scraping (Apollo/LinkedIn integration)
- [ ] A/B subject line testing
- [ ] Reply tracking
- [ ] Follow-up sequences
- [ ] Stripe credits checkout
- [ ] Team workspaces

## License

MIT
