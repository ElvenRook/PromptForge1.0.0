/* ============================================
   PROMPTFORGE — GROQ OPTIMIZE API ROUTE
   POST /api/optimize
   ============================================ */

import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt, buildUserMessage } from "@/lib/templates";
import { parseOptimizationResponse } from "@/lib/parser";
import type { Mode, ContextFields } from "@/lib/types";

interface RequestBody {
  input: string;
  mode: Mode;
  context: ContextFields;
  toneChips: string[];
}

export async function POST(req: NextRequest) {
  try {
    const body: RequestBody = await req.json();
    const { input, mode, context, toneChips } = body;

    if (!input || !mode) {
      return NextResponse.json(
        { error: "Input and mode are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        result: generateFallbackResult(input, mode, context, toneChips),
      });
    }

    const systemPrompt = buildSystemPrompt(mode, context);
    const userMessage = buildUserMessage(input, mode, toneChips);

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature: 0.8,
        max_tokens: 4096,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API error:", errText);
      return NextResponse.json(
        { error: `Groq API error: ${response.status}` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawContent = data.choices?.[0]?.message?.content || "";
    const result = parseOptimizationResponse(rawContent);

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Optimize API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/* ---- Fallback generator for demo mode (no API key) ---- */
function generateFallbackResult(
  input: string,
  mode: Mode,
  context: ContextFields,
  toneChips: string[]
) {
  const modeLabels: Record<Mode, string> = {
    image: "Image Generation",
    social: "Social Media",
    video: "Video Production",
    brainstorm: "Brainstorming",
    uiux: "UI/UX Design",
    general: "General",
    code: "Software Engineering",
  };

  const toneNote =
    toneChips.length > 0
      ? `\n- **Style preferences**: ${toneChips.join(", ")}`
      : "";
  const audienceNote = context.audience
    ? `\n- **Target audience**: ${context.audience}`
    : "";
  const platformNote = context.platform
    ? `\n- **Platform**: ${context.platform}`
    : "";

  return {
    objective: `Transform the user's ${modeLabels[mode].toLowerCase()} concept into a polished, high-impact output. The core vision: "${input.substring(0, 120)}${input.length > 120 ? "..." : ""}"`,

    strategicAnalysis: `**Mode**: ${modeLabels[mode]}${audienceNote}${platformNote}${toneNote}

**Key Opportunities**:
- Leverage specificity and context to maximize output quality
- Apply domain-specific best practices for ${modeLabels[mode].toLowerCase()}
- Consider multiple creative angles before settling on the strongest direction

**Constraints Identified**: ${context.constraints || "None specified — optimizing for maximum flexibility"}

> ⚠️ **Demo Mode**: Add your Groq API key in \`.env.local\` for AI-powered optimization. Get a free key at [console.groq.com/keys](https://console.groq.com/keys)`,

    enhancedIdeas: `1. **Direct Enhancement** — Refine the original concept with expert-level detail and precision
2. **Creative Reframe** — Approach the concept from an unexpected angle for fresh impact
3. **Audience-First Approach** — Rebuild the concept starting from the end-user's emotional journey
4. **Trend Integration** — Weave in current ${modeLabels[mode].toLowerCase()} trends for maximum relevance
5. **Scale-Up Vision** — Expand the concept into a larger ecosystem or campaign`,

    bestRecommendations: `**Recommended Direction #1: Direct Enhancement with Expert Detail**
This approach maximizes quality by applying deep domain expertise while staying true to the original vision. It's the highest-confidence path to an excellent result.

**Recommended Direction #2: Audience-First Creative Reframe**
This approach often surfaces breakthrough insights by forcing a perspective shift. It may reveal opportunities the original concept missed.`,

    masterPrompt: `Act as a world-class ${modeLabels[mode]} expert with 20+ years of experience.

**Your task**: ${input}

**Context & Requirements**:
${context.audience ? `- Target audience: ${context.audience}` : "- Target audience: General/professional"}
${context.platform ? `- Platform/medium: ${context.platform}` : "- Platform: Flexible/multi-platform"}
${context.tone ? `- Tone: ${context.tone}` : "- Tone: Professional yet engaging"}
${context.constraints ? `- Constraints: ${context.constraints}` : "- No specific constraints"}
${toneChips.length > 0 ? `- Style: ${toneChips.join(", ")}` : ""}

**Output Requirements**:
- Provide comprehensive, production-ready output
- Include specific, actionable details (not generic advice)
- Consider edge cases and potential issues
- Apply current best practices and trends
- Structure the output for clarity and immediate usability

**Quality Standards**:
- Expert-level depth and accuracy
- Original, creative thinking
- Practical and implementable
- Well-structured and scannable

Please provide your complete, detailed response.`,

    advancedVariations: `**Variation 1 — Concise (Essential Core)**
"${input.substring(0, 80)}..." → Stripped to the critical requirements only. Best when you need fast, focused output.

**Variation 2 — Detailed (Maximum Context)**
An expanded version with additional constraints, examples, quality rubrics, and step-by-step structure. Best for complex, nuanced outputs.

**Variation 3 — Creative (Unexpected Angle)**
A reframed version that approaches the concept from an orthogonal perspective, designed to produce surprising and innovative results.`,

    uiuxConcepts:
      mode === "uiux"
        ? `**Recommended Layout**: Modern dashboard with sidebar navigation and card-based content areas.

**Key Screens**:
1. Dashboard / Overview — Key metrics and quick actions
2. Detail / Editor — Primary workflow screen
3. Settings / Preferences — Configuration and customization
4. Onboarding — First-time user experience

**Design Direction**: Clean, spacious layout with subtle pastel accents, generous whitespace, and smooth micro-animations for state transitions.`
        : "N/A — Not a UI/UX mode request.",

    nextLevelImprovements: `1. **Chain prompts** — Use the Master Prompt output as input for a second-round refinement prompt
2. **A/B test variations** — Run all 3 variations and compare outputs for the strongest result
3. **Add examples** — Include 2-3 reference examples in the prompt for style/quality calibration
4. **Iterative refinement** — Take the best output and run it through another optimization pass with specific feedback
5. **Cross-mode synergy** — Combine insights from multiple modes (e.g., brainstorm → code, or social → video) for comprehensive coverage`,
  };
}
