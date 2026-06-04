"use client";

import React from "react";

interface HeaderProps {
  onHistoryToggle: () => void;
}

export default function Header({ onHistoryToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-[var(--color-border-subtle)]"
      style={{ borderRadius: 0 }}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="text-2xl">⚡</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--color-accent-secondary)] animate-pulse" />
          </div>
          <h1 className="text-xl font-bold tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
            <span className="gradient-text">PromptForge</span>
          </h1>
          <span
            className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full"
            style={{
              background: "linear-gradient(135deg, rgba(124,92,252,0.1), rgba(244,114,182,0.1))",
              color: "var(--color-accent-primary)",
              border: "1px solid var(--color-border-subtle)",
            }}
          >
            Studio
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          <button
            onClick={onHistoryToggle}
            className="btn-ghost"
            id="history-toggle-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
            <span className="hidden sm:inline">History</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
