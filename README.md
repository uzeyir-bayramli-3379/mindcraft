# LinkHive

Community Intelligence & ROI Visibility Platform.

LinkHive connects fragmented community engagement signals into clean, leadership-ready visibility around revenue influence, retention, participation, and risk.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key (server-side only) | Yes (for chat) |
| `NEXT_PUBLIC_LOGIN_URL` | External dashboard/login URL for Login buttons | Yes |

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Deploy to Vercel

1. Push your repo to GitHub
2. Import it in [Vercel](https://vercel.com/new)
3. Add `GEMINI_API_KEY` and `NEXT_PUBLIC_LOGIN_URL` in Vercel → Settings → Environment Variables
4. Deploy

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript**
- **Tailwind CSS v4**
- **@google/genai** (Gemini 2.5 Flash Lite)

## Architecture

- `/` — Landing page (static, no auth)
- `/api/chat` — Secure Gemini route handler (server-side API key)
- No database, no auth backend, no CMS

## Notes

- All metrics shown on the landing page are **sample demo values**
- Public data context is sourced from [opendata.az](https://opendata.az/en) for benchmarking inspiration only
- The Q&A assistant is a product explainer, not a live analytics engine
