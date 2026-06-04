"use client";

import React, { useState } from "react";
import { MODES, TONE_CHIPS, Mode, ContextFields } from "@/lib/types";

interface InputPanelProps {
  mode: Mode;
  onOptimize: (input: string, context: ContextFields, toneChips: string[]) => void;
  isLoading: boolean;
}

export default function InputPanel({ mode, onOptimize, isLoading }: InputPanelProps) {
  const [input, setInput] = useState("");
  const [showContext, setShowContext] = useState(false);
  const [context, setContext] = useState<ContextFields>({
    audience: "",
    platform: "",
    tone: "",
    constraints: "",
  });
  const [activeChips, setActiveChips] = useState<string[]>([]);

  const currentMode = MODES.find((m) => m.id === mode);

  const toggleChip = (chipId: string) => {
    setActiveChips((prev) =>
      prev.includes(chipId)
        ? prev.filter((c) => c !== chipId)
        : [...prev, chipId]
    );
  };

  const handleOptimize = () => {
    if (!input.trim() || isLoading) return;
    onOptimize(input.trim(), context, activeChips);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleOptimize();
    }
  };

  return (
    <section className="glass-panel-elevated p-6 sm:p-8 animate-float-up" aria-label="Prompt Input">
      {/* Textarea */}
      <div className="relative">
        <textarea
          id="prompt-input"
          className="prompt-textarea"
          placeholder={currentMode?.placeholder || "Enter your idea, goal, or concept..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          aria-label="Your idea or concept"
        />
        <div
          className="absolute bottom-3 right-4 text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          {input.length} chars
        </div>
      </div>

      {/* Context Toggle */}
      <button
        className="mt-4 flex items-center gap-2 text-sm font-medium transition-colors duration-200"
        style={{ color: "var(--color-text-secondary)" }}
        onClick={() => setShowContext(!showContext)}
        id="context-toggle"
      >
        <span
          className="transition-transform duration-300"
          style={{ transform: showContext ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          ▸
        </span>
        Context (optional)
      </button>

      {/* Context Fields */}
      {showContext && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-float-up">
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-muted)" }}>
              Target Audience
            </label>
            <input
              className="input-field"
              placeholder="e.g. Gen-Z professionals"
              value={context.audience}
              onChange={(e) => setContext({ ...context, audience: e.target.value })}
              id="context-audience"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-muted)" }}>
              Platform
            </label>
            <input
              className="input-field"
              placeholder="e.g. Instagram, YouTube"
              value={context.platform}
              onChange={(e) => setContext({ ...context, platform: e.target.value })}
              id="context-platform"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-muted)" }}>
              Tone
            </label>
            <input
              className="input-field"
              placeholder="e.g. Professional, playful"
              value={context.tone}
              onChange={(e) => setContext({ ...context, tone: e.target.value })}
              id="context-tone"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-muted)" }}>
              Constraints
            </label>
            <input
              className="input-field"
              placeholder="e.g. Budget: $500, Timeline: 2 weeks"
              value={context.constraints}
              onChange={(e) => setContext({ ...context, constraints: e.target.value })}
              id="context-constraints"
            />
          </div>
        </div>
      )}

      {/* Tone Chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {TONE_CHIPS.map((chip) => (
          <button
            key={chip.id}
            className={`chip ${activeChips.includes(chip.id) ? "active" : ""}`}
            onClick={() => toggleChip(chip.id)}
            id={`chip-${chip.id}`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Optimize Button */}
      <div className="mt-6 flex items-center gap-4">
        <button
          className={`btn-primary ${isLoading ? "" : "animate-pulse-glow"}`}
          onClick={handleOptimize}
          disabled={!input.trim() || isLoading}
          id="optimize-btn"
          style={{ opacity: !input.trim() || isLoading ? 0.6 : 1 }}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Optimizing...</span>
            </span>
          ) : (
            <span>✨ Optimize</span>
          )}
        </button>
        <span className="text-xs hidden sm:inline" style={{ color: "var(--color-text-muted)" }}>
          or press Ctrl+Enter
        </span>
      </div>
    </section>
  );
}
