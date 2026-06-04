# PromptForge 1.0.0

Transform any idea, goal, or concept into perfectly optimized AI prompts. Powered by Groq (llama-3.1-8b-instant) for intelligent prompt engineering across image generation, social media, video, brainstorming, UI/UX, and more.

## Features

- **7 Optimization Modes**: Image, Social Media, Video, Brainstorm, UI/UX, General, Code
- **Smart Context Fields**: Target audience, platform, tone, and constraints
- **Tone Chips**: Quick style presets (professional, creative, concise, etc.)
- **History**: Browse, reload, and manage past optimizations
- **Export**: Copy sections individually or export as Markdown

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- SQLite (better-sqlite3)
- Groq API (llama-3.1-8b-instant)

## Getting Started

```bash
# Install dependencies
npm install

# Set up your Groq API key
# Get one at https://console.groq.com/keys
# Add to .env.local:
GROQ_API_KEY=your_key_here

# Start dev server
npm run dev
```

## Build

```bash
npm run build
npm start
```
