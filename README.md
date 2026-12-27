# Portfolio

My personal portfolio, in English and Spanish, with an AI assistant that answers recruiters' questions about my profile.

**Live:** https://tomirios2005.github.io/ReactPortfolio/

## Features

- **AI assistant:** a chat that answers from my profile. A Supabase Edge Function calls the Groq API, so the API key never reaches the browser
- **Question log:** each question is saved to PostgreSQL in a table protected with row level security, and I get an email for each one
- **Two languages:** English and Spanish with i18next, detected from the browser
- **Animations:** scroll and entry effects with Framer Motion

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, i18next
- **Backend:** Supabase Edge Functions (Deno), PostgreSQL, Groq API, Resend
- **Hosting:** GitHub Pages

## Run it locally

```bash
git clone https://github.com/Tomirios2005/ReactPortfolio.git
cd ReactPortfolio
npm install
npm run dev
```

The assistant uses the deployed Edge Function. To run your own copy, set `GROQ_API_KEY` (required) and `RESEND_API_KEY` (email notices) as Supabase secrets, and change the function URL in `src/components/llm/Chat.tsx`.

## Project structure

```
src/
├── components/
│   ├── llm/          # AI assistant chat
│   ├── card/         # Project cards
│   ├── header/       # Navigation and language switch
│   └── background/
├── i18n.ts           # English and Spanish texts
└── App.tsx
supabase/
├── functions/portfolio-bot/   # Edge Function and its system prompt
└── migrations/                # chat_logs table
```

## Deploy

```bash
npm run deploy
```

This builds the site and publishes it to the `gh-pages` branch.
