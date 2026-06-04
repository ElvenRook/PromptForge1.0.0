"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import ModeSelector from "@/components/ModeSelector";
import InputPanel from "@/components/InputPanel";
import OutputPanel from "@/components/OutputPanel";
import HistoryDrawer from "@/components/HistoryDrawer";
import { Mode, ContextFields, OptimizationResult, HistoryEntry } from "@/lib/types";

export default function Home() {
  const [mode, setMode] = useState<Mode>("general");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);
  
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load history on mount
  useEffect(() => {
    setMounted(true);
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data.entries || []);
      }
    } catch (error) {
      console.error("Failed to load history", error);
    }
  };

  const handleOptimize = async (
    input: string,
    context: ContextFields,
    toneChips: string[]
  ) => {
    setIsLoading(true);
    setResult(null);

    try {
      // 1. Call optimization API
      const res = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, mode, context, toneChips }),
      });

      if (!res.ok) throw new Error("Optimization failed");

      const data = await res.json();
      const newResult = data.result;
      setResult(newResult);

      // 2. Save to history
      await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, mode, context, result: newResult }),
      });

      // 3. Refresh history list
      fetchHistory();
    } catch (error) {
      console.error(error);
      alert("Failed to optimize prompt. Please check your connection and API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyAll = () => {
    if (!result) return;
    
    let fullText = "";
    Object.entries(result).forEach(([key, value]) => {
      if (value && value !== "N/A" && !value.startsWith("N/A")) {
        fullText += `--- ${key.toUpperCase()} ---\n\n${value}\n\n`;
      }
    });
    
    navigator.clipboard.writeText(fullText);
    // Could add a toast notification here
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    setMode(entry.mode);
    setResult(entry.result);
    setIsHistoryOpen(false);
    // Scroll to output
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }, 100);
  };

  const handleClearHistory = async () => {
    if (!confirm("Are you sure you want to clear all history?")) return;
    
    try {
      await fetch("/api/history", { method: "DELETE" });
      setHistory([]);
      setIsHistoryOpen(false);
    } catch (error) {
      console.error("Failed to clear history", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onHistoryToggle={() => setIsHistoryOpen(true)} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8">
        
        {/* Intro Text */}
        <div className="text-center max-w-2xl mx-auto animate-float-up">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Transform Ideas into <span className="gradient-text">Expert Prompts</span>
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Select a mode, describe what you want to achieve, and let Groq (llama-3.1-8b-instant) engineer the perfect prompt and creative strategy for you.
          </p>
        </div>

        {/* Mode Selector */}
        <ModeSelector selected={mode} onChange={setMode} />

        {/* Main Input Area */}
        <InputPanel 
          mode={mode} 
          onOptimize={handleOptimize} 
          isLoading={isLoading} 
        />

        {/* Results Area */}
        {isLoading && (
          <div className="mt-8 p-8 glass-panel-elevated text-center animate-pulse">
            <div className="inline-block w-8 h-8 border-4 border-t-[var(--color-accent-primary)] border-r-[var(--color-accent-secondary)] border-b-transparent border-l-transparent rounded-full animate-spin mb-4" />
            <p className="font-medium text-[var(--color-text-secondary)]">
              Engineering the perfect prompt...
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-2">
              Analyzing constraints, applying frameworks, generating variations.
            </p>
          </div>
        )}

        {result && !isLoading && (
          <OutputPanel result={result} onCopyAll={handleCopyAll} />
        )}
      </main>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
        onClear={handleClearHistory}
      />

      {/* Background Particles */}
      {mounted && (
        <div className="particles">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="particle bg-gradient-to-tr from-[rgba(124,92,252,0.4)] to-[rgba(56,189,248,0.4)]"
              style={{
                width: Math.random() * 300 + 50 + "px",
                height: Math.random() * 300 + 50 + "px",
                left: Math.random() * 100 + "vw",
                animationDuration: Math.random() * 20 + 20 + "s",
                animationDelay: "-" + (Math.random() * 20) + "s",
                filter: "blur(60px)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
