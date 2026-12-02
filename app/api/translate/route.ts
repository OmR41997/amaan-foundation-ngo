import { NextResponse } from "next/server";
import { translateBatchToHindi } from "@/lib/translate";

const MAX_TEXTS_PER_REQUEST = 120;
const MAX_TEXT_LENGTH = 1500;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      texts?: unknown;
      locale?: unknown;
    };

    if (body?.locale !== "hi" || !Array.isArray(body?.texts)) {
      return NextResponse.json({ translations: {} });
    }

    const sanitized = body.texts
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item.length <= MAX_TEXT_LENGTH)
      .slice(0, MAX_TEXTS_PER_REQUEST);

    if (sanitized.length === 0) {
      return NextResponse.json({ translations: {} });
    }

    const translations = await translateBatchToHindi(sanitized, {
      concurrency: 5,
      budgetMs: 8000,
    });

    return NextResponse.json({ translations });
  } catch {
    // Graceful non-breaking fallback: return empty map so UI keeps original text
    return NextResponse.json({ translations: {} });
  }
}
