/* ============================================
   PROMPTFORGE — SQLITE DATABASE MANAGER
   Uses better-sqlite3 for local persistence
   ============================================ */

import Database from "better-sqlite3";
import path from "path";

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (db) return db;

  const dbPath = path.join(process.cwd(), "promptforge.db");
  db = new Database(dbPath);

  // Enable WAL mode for better concurrent performance
  db.pragma("journal_mode = WAL");

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      input TEXT NOT NULL,
      mode TEXT NOT NULL,
      context_audience TEXT DEFAULT '',
      context_platform TEXT DEFAULT '',
      context_tone TEXT DEFAULT '',
      context_constraints TEXT DEFAULT '',
      result_objective TEXT DEFAULT '',
      result_strategic_analysis TEXT DEFAULT '',
      result_enhanced_ideas TEXT DEFAULT '',
      result_best_recommendations TEXT DEFAULT '',
      result_master_prompt TEXT DEFAULT '',
      result_advanced_variations TEXT DEFAULT '',
      result_uiux_concepts TEXT DEFAULT '',
      result_next_level_improvements TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  return db;
}

export interface HistoryRow {
  id: number;
  input: string;
  mode: string;
  context_audience: string;
  context_platform: string;
  context_tone: string;
  context_constraints: string;
  result_objective: string;
  result_strategic_analysis: string;
  result_enhanced_ideas: string;
  result_best_recommendations: string;
  result_master_prompt: string;
  result_advanced_variations: string;
  result_uiux_concepts: string;
  result_next_level_improvements: string;
  created_at: string;
}

export function insertHistory(data: {
  input: string;
  mode: string;
  context: { audience: string; platform: string; tone: string; constraints: string };
  result: {
    objective: string;
    strategicAnalysis: string;
    enhancedIdeas: string;
    bestRecommendations: string;
    masterPrompt: string;
    advancedVariations: string;
    uiuxConcepts: string;
    nextLevelImprovements: string;
  };
}): number {
  const database = getDb();
  const stmt = database.prepare(`
    INSERT INTO history (
      input, mode,
      context_audience, context_platform, context_tone, context_constraints,
      result_objective, result_strategic_analysis, result_enhanced_ideas,
      result_best_recommendations, result_master_prompt, result_advanced_variations,
      result_uiux_concepts, result_next_level_improvements
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    data.input,
    data.mode,
    data.context.audience,
    data.context.platform,
    data.context.tone,
    data.context.constraints,
    data.result.objective,
    data.result.strategicAnalysis,
    data.result.enhancedIdeas,
    data.result.bestRecommendations,
    data.result.masterPrompt,
    data.result.advancedVariations,
    data.result.uiuxConcepts,
    data.result.nextLevelImprovements
  );
  return info.lastInsertRowid as number;
}

export function getHistory(limit = 50): HistoryRow[] {
  const database = getDb();
  const stmt = database.prepare(
    "SELECT * FROM history ORDER BY created_at DESC LIMIT ?"
  );
  return stmt.all(limit) as HistoryRow[];
}

export function getHistoryById(id: number): HistoryRow | undefined {
  const database = getDb();
  const stmt = database.prepare("SELECT * FROM history WHERE id = ?");
  return stmt.get(id) as HistoryRow | undefined;
}

export function deleteHistoryEntry(id: number): void {
  const database = getDb();
  const stmt = database.prepare("DELETE FROM history WHERE id = ?");
  stmt.run(id);
}

export function clearHistory(): void {
  const database = getDb();
  database.exec("DELETE FROM history");
}
