/* ============================================
   PROMPTFORGE — RESPONSE PARSER
   Parses Groq response into sections
   ============================================ */

import { OptimizationResult } from "./types";

const SECTION_MAP: { pattern: RegExp; key: keyof OptimizationResult }[] = [
  { pattern: /##\s*Objective/i, key: "objective" },
  { pattern: /##\s*Strategic\s*Analysis/i, key: "strategicAnalysis" },
  { pattern: /##\s*Enhanced\s*Ideas/i, key: "enhancedIdeas" },
  { pattern: /##\s*Best\s*Recommendations/i, key: "bestRecommendations" },
  {
    pattern: /##\s*Optimized\s*Master\s*Prompt/i,
    key: "masterPrompt",
  },
  { pattern: /##\s*Advanced\s*Variations/i, key: "advancedVariations" },
  { pattern: /##\s*UI\/UX\s*Concepts/i, key: "uiuxConcepts" },
  {
    pattern: /##\s*Next[\s-]*Level\s*Improvements/i,
    key: "nextLevelImprovements",
  },
];

export function parseOptimizationResponse(raw: string): OptimizationResult {
  const result: OptimizationResult = {
    objective: "",
    strategicAnalysis: "",
    enhancedIdeas: "",
    bestRecommendations: "",
    masterPrompt: "",
    advancedVariations: "",
    uiuxConcepts: "",
    nextLevelImprovements: "",
  };

  // Find all section positions
  const positions: { key: keyof OptimizationResult; start: number }[] = [];

  for (const { pattern, key } of SECTION_MAP) {
    const match = raw.match(pattern);
    if (match && match.index !== undefined) {
      positions.push({ key, start: match.index + match[0].length });
    }
  }

  // Sort by position
  positions.sort((a, b) => a.start - b.start);

  // Extract content between sections
  for (let i = 0; i < positions.length; i++) {
    const start = positions[i].start;
    const end = i + 1 < positions.length ? raw.lastIndexOf("##", positions[i + 1].start) : raw.length;
    const content = raw.substring(start, end).trim();
    result[positions[i].key] = content;
  }

  // Fallback: if no sections found, put everything in masterPrompt
  if (positions.length === 0) {
    result.masterPrompt = raw.trim();
    result.objective = "See Master Prompt for full optimization output.";
  }

  return result;
}
