# Movie Character Chatbot

Chat with Batman, Iron Man, or the Joker — powered by Groq + LLaMA 3.

## Setup

```bash
npm install
cp .env.local.example .env.local
# add your Groq API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push to GitHub
2. Import to Vercel
3. Add `GROQ_API_KEY` in Vercel Environment Variables
4. Deploy

## Stack

- Next.js 14 (App Router)
- JavaScript
- Groq API (llama3-70b-8192)
- Plain CSS
