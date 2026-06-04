import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptForge — AI Prompt Optimization Studio",
  description:
    "Transform any idea, goal, or concept into perfectly optimized AI prompts. Powered by Groq (llama-3.1-8b-instant) for intelligent prompt engineering across image generation, social media, video, brainstorming, UI/UX, and more.",
  keywords: [
    "prompt engineering",
    "AI prompts",
    "prompt optimizer",
    "Groq",
    "llama3",
    "image generation prompts",
    "content creation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
