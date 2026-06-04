/* ============================================
   PROMPTFORGE — HISTORY API ROUTE
   GET /api/history        — List history
   POST /api/history       — Save entry
   DELETE /api/history      — Clear all or by id
   ============================================ */

import { NextRequest, NextResponse } from "next/server";
import {
  insertHistory,
  getHistory,
  deleteHistoryEntry,
  clearHistory,
} from "@/lib/db";

export async function GET() {
  try {
    const entries = getHistory(50);
    return NextResponse.json({ entries });
  } catch (error) {
    console.error("History GET error:", error);
    return NextResponse.json(
      { error: "Failed to load history" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const id = insertHistory(body);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error("History POST error:", error);
    return NextResponse.json(
      { error: "Failed to save history" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      deleteHistoryEntry(parseInt(id, 10));
    } else {
      clearHistory();
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("History DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete history" },
      { status: 500 }
    );
  }
}
