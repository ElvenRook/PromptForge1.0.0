"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { saveAs } from "file-saver";
import { OptimizationResult, OUTPUT_SECTIONS } from "@/lib/types";

interface OutputPanelProps {
  result: OptimizationResult;
  onCopyAll: () => void;
}

export default function OutputPanel({ result, onCopyAll }: OutputPanelProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    OUTPUT_SECTIONS.reduce((acc, sec) => {
      acc[sec.key] = sec.defaultOpen;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const [copiedKeys, setCopiedKeys] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopy = (key: string, content: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(content);
    setCopiedKeys((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const handleExportMarkdown = () => {
    let md = "# PromptForge Optimization Result\n\n";
    OUTPUT_SECTIONS.forEach((sec) => {
      if (result[sec.key] && result[sec.key] !== "N/A" && !result[sec.key].startsWith("N/A")) {
        md += `## ${sec.icon} ${sec.title}\n\n${result[sec.key]}\n\n---\n\n`;
      }
    });
    
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    saveAs(blob, "promptforge-optimization.md");
  };

  // Check if we actually have any result data
  const hasData = Object.values(result).some((v) => v && v.length > 0);
  if (!hasData) return null;

  return (
    <section className="mt-8 animate-float-up stagger-children" aria-label="Optimization Output">
      
      {/* Action Bar */}
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-lg font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
          Optimization Results
        </h2>
        <div className="flex gap-2">
          <button onClick={onCopyAll} className="btn-ghost text-xs">
            <span className="text-[14px]">📋</span> Copy All
          </button>
          <button onClick={handleExportMarkdown} className="btn-ghost text-xs">
            <span className="text-[14px]">💾</span> Export MD
          </button>
        </div>
      </div>

      {/* Accordion Sections */}
      <div className="flex flex-col gap-2">
        {OUTPUT_SECTIONS.map((section) => {
          const content = result[section.key];
          
          // Skip empty or N/A sections
          if (!content || content.startsWith("N/A")) return null;
          
          const isOpen = openSections[section.key];
          const isMasterPrompt = section.key === "masterPrompt";

          return (
            <div
              key={section.key}
              className={`output-section ${isOpen ? "open" : ""}`}
            >
              <div
                className="output-section-header"
                onClick={() => toggleSection(section.key)}
              >
                <div className="output-section-title">
                  <span className="section-icon">{section.icon}</span>
                  {section.title}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    className={`btn-copy ${copiedKeys[section.key] ? "copied" : ""}`}
                    onClick={(e) => handleCopy(section.key, content, e)}
                  >
                    {copiedKeys[section.key] ? "✓ Copied" : "Copy"}
                  </button>
                  <span className="output-section-chevron">▼</span>
                </div>
              </div>

              <div className="output-section-body">
                {isMasterPrompt ? (
                  <div className="master-prompt-card mt-2">
                    <pre>{content}</pre>
                  </div>
                ) : (
                  <div className="prose prose-sm prose-slate max-w-none mt-2 text-[var(--color-text-secondary)]">
                    <ReactMarkdown>{content}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
