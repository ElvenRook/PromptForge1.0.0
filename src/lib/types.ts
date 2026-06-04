/* ============================================
   PROMPTFORGE — TYPE DEFINITIONS
   ============================================ */

export type Mode =
  | "image"
  | "social"
  | "video"
  | "brainstorm"
  | "uiux"
  | "general"
  | "code";

export interface ModeConfig {
  id: Mode;
  icon: string;
  label: string;
  description: string;
  placeholder: string;
}

export interface ContextFields {
  audience: string;
  platform: string;
  tone: string;
  constraints: string;
}

export interface OptimizationResult {
  objective: string;
  strategicAnalysis: string;
  enhancedIdeas: string;
  bestRecommendations: string;
  masterPrompt: string;
  advancedVariations: string;
  uiuxConcepts: string;
  nextLevelImprovements: string;
}

export interface HistoryEntry {
  id: number;
  input: string;
  mode: Mode;
  context: ContextFields;
  result: OptimizationResult;
  createdAt: string;
}

export const MODES: ModeConfig[] = [
  {
    id: "image",
    icon: "🎨",
    label: "Image Gen",
    description: "Composition, lighting, camera, mood",
    placeholder:
      'e.g. "A serene Japanese garden at golden hour with cherry blossoms falling..."',
  },
  {
    id: "social",
    icon: "📱",
    label: "Social Media",
    description: "Hooks, captions, CTAs, engagement",
    placeholder:
      'e.g. "Launch post for our new productivity app targeting Gen-Z..."',
  },
  {
    id: "video",
    icon: "🎬",
    label: "Video",
    description: "Scripts, scenes, shot lists",
    placeholder:
      'e.g. "60-second explainer video about how blockchain works for beginners..."',
  },
  {
    id: "brainstorm",
    icon: "💡",
    label: "Brainstorm",
    description: "Divergent ideation frameworks",
    placeholder:
      'e.g. "Innovative ways to reduce food waste in restaurants..."',
  },
  {
    id: "uiux",
    icon: "🖥️",
    label: "UI/UX",
    description: "Screens, flows, design specs",
    placeholder:
      'e.g. "Dashboard for a fitness tracking app with social features..."',
  },
  {
    id: "general",
    icon: "✍️",
    label: "General",
    description: "Universal prompt optimization",
    placeholder:
      'e.g. "Help me write a compelling cover letter for a senior engineering role..."',
  },
  {
    id: "code",
    icon: "💻",
    label: "Code",
    description: "Architecture, APIs, systems",
    placeholder:
      'e.g. "Build a real-time chat system with typing indicators and read receipts..."',
  },
];

export const TONE_CHIPS = [
  { id: "viral", label: "🔥 Make it viral" },
  { id: "enterprise", label: "🏢 Enterprise tone" },
  { id: "minimal", label: "✨ Minimalist" },
  { id: "bold", label: "⚡ Bold & disruptive" },
  { id: "friendly", label: "😊 Friendly" },
  { id: "technical", label: "🔧 Technical" },
];

export const OUTPUT_SECTIONS: {
  key: keyof OptimizationResult;
  icon: string;
  title: string;
  defaultOpen: boolean;
}[] = [
  { key: "objective", icon: "🎯", title: "Objective", defaultOpen: true },
  {
    key: "strategicAnalysis",
    icon: "📊",
    title: "Strategic Analysis",
    defaultOpen: false,
  },
  {
    key: "enhancedIdeas",
    icon: "💡",
    title: "Enhanced Ideas",
    defaultOpen: false,
  },
  {
    key: "bestRecommendations",
    icon: "⭐",
    title: "Best Recommendations",
    defaultOpen: false,
  },
  {
    key: "masterPrompt",
    icon: "📝",
    title: "Optimized Master Prompt",
    defaultOpen: true,
  },
  {
    key: "advancedVariations",
    icon: "🔄",
    title: "Advanced Variations",
    defaultOpen: false,
  },
  {
    key: "uiuxConcepts",
    icon: "🖥️",
    title: "UI/UX Concepts",
    defaultOpen: false,
  },
  {
    key: "nextLevelImprovements",
    icon: "🚀",
    title: "Next-Level Improvements",
    defaultOpen: false,
  },
];
