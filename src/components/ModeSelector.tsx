"use client";

import React from "react";
import { MODES, Mode } from "@/lib/types";

interface ModeSelectorProps {
  selected: Mode;
  onChange: (mode: Mode) => void;
}

export default function ModeSelector({ selected, onChange }: ModeSelectorProps) {
  return (
    <section className="w-full" aria-label="Optimization Mode Selector">
      <p
        className="text-sm font-medium mb-3"
        style={{ color: "var(--color-text-secondary)" }}
      >
        Select optimization mode
      </p>
      <div className="flex flex-wrap gap-2 sm:gap-3 stagger-children">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            data-mode={mode.id}
            className={`mode-card animate-float-up ${
              selected === mode.id ? "active" : ""
            }`}
            onClick={() => onChange(mode.id)}
            aria-pressed={selected === mode.id}
            id={`mode-${mode.id}`}
            title={mode.description}
          >
            <span className="mode-icon">{mode.icon}</span>
            <span className="mode-label">{mode.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
