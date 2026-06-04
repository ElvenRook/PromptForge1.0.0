"use client";

import React from "react";
import { HistoryEntry } from "@/lib/types";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onSelect,
  onClear,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div className="history-overlay" onClick={onClose} aria-hidden="true" />

      {/* Drawer */}
      <aside
        className="history-drawer flex flex-col"
        role="dialog"
        aria-label="Optimization History"
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-border-subtle)]">
          <h2
            className="text-lg font-semibold"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            History
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgba(124,92,252,0.1)] transition-colors"
            aria-label="Close history"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {history.length === 0 ? (
            <div className="p-8 text-center text-sm text-[var(--color-text-muted)]">
              No optimization history yet.
            </div>
          ) : (
            <div className="flex flex-col">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="history-item"
                  onClick={() => onSelect(entry)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: "var(--color-surface-raised)",
                        color: "var(--color-accent-primary)",
                        border: "1px solid var(--color-border-subtle)",
                      }}
                    >
                      {entry.mode}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">
                      {new Date(entry.createdAt).toLocaleDateString()}{" "}
                      {new Date(entry.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-text-primary)] line-clamp-2">
                    {entry.input}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {history.length > 0 && (
          <div className="p-5 border-t border-[var(--color-border-subtle)]">
            <button
              onClick={onClear}
              className="w-full py-2 px-4 rounded-md text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
            >
              Clear History
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
