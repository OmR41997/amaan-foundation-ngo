"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  lookupStaticHindi,
  needsHindiTranslation,
  resolveTranslatedText,
} from "@/lib/translate-shared";

const STORAGE_KEY = "amid_hi_translations_v1";
const MAX_LOCAL_ENTRIES = 1000;
const CHUNK_SIZE = 40;

const memoryCache = new Map<string, string>();
let hasHydratedStorage = false;

function ensureStorageHydrated() {
  if (hasHydratedStorage || typeof window === "undefined") return;
  hasHydratedStorage = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (parsed && typeof parsed === "object") {
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string" && v.trim()) {
          memoryCache.set(k, v);
        }
      }
    }
  } catch {
    // Ignore storage read errors (e.g. private browsing restrictions)
  }
}

function persistStorageCache() {
  if (typeof window === "undefined") return;
  try {
    const entries = Array.from(memoryCache.entries()).slice(-MAX_LOCAL_ENTRIES);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore quota/storage write errors
  }
}

/**
 * Automatically translates dynamic/missing English strings to Hindi via `/api/translate`
 * when `enabled` is true. Uses in-memory + localStorage caching and never blocks rendering
 * or throws if the translation service is unavailable.
 */
export function useAutoTranslate(texts: readonly string[], enabled: boolean) {
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const requestedRef = useRef<Set<string>>(new Set());

  const uniqueTexts = useMemo(() => {
    if (!enabled) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const t of texts) {
      if (typeof t !== "string") continue;
      const trimmed = t.trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      if (needsHindiTranslation(trimmed)) {
        list.push(trimmed);
      }
    }
    return list;
  }, [texts, enabled]);

  const textsSignature = useMemo(() => uniqueTexts.join("\u0001"), [uniqueTexts]);

  useEffect(() => {
    if (!enabled || uniqueTexts.length === 0) return;
    let cancelled = false;

    async function run() {
      ensureStorageHydrated();

      const cachedHits: Record<string, string> = {};
      const missing: string[] = [];

      for (const text of uniqueTexts) {
        const hit = memoryCache.get(text);
        if (hit) {
          cachedHits[text] = hit;
        } else if (!requestedRef.current.has(text)) {
          missing.push(text);
          requestedRef.current.add(text);
        }
      }

      if (!cancelled && Object.keys(cachedHits).length > 0) {
        setTranslations((prev) => ({ ...prev, ...cachedHits }));
      }

      if (missing.length === 0) return;

      for (let i = 0; i < missing.length; i += CHUNK_SIZE) {
        if (cancelled) return;
        const chunk = missing.slice(i, i + CHUNK_SIZE);
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: chunk, locale: "hi" }),
          });
          if (!res.ok) continue;
          const data = (await res.json()) as {
            translations?: Record<string, string>;
          };
          const received = data?.translations;
          if (!received || typeof received !== "object") continue;

          const validEntries: Record<string, string> = {};
          for (const [orig, translated] of Object.entries(received)) {
            if (typeof translated === "string" && translated.trim() && translated.trim() !== orig) {
              memoryCache.set(orig, translated);
              validEntries[orig] = translated;
            }
          }

          if (Object.keys(validEntries).length > 0) {
            persistStorageCache();
            if (!cancelled) {
              setTranslations((prev) => ({ ...prev, ...validEntries }));
            }
          }
        } catch {
          // Non-breaking fallback: keep original text
        }
      }
    }

    void run();

    return () => {
      cancelled = true;
    };
  }, [enabled, textsSignature, uniqueTexts]);

  return useCallback(
    (text: string) => {
      if (!enabled || !text) return text;
      const staticHit = lookupStaticHindi(text);
      if (staticHit) return staticHit;
      return resolveTranslatedText(translations, text);
    },
    [enabled, translations]
  );
}
