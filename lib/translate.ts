import {
  lookupStaticHindi,
  needsHindiTranslation,
} from "@/lib/translate-shared";

const MAX_CACHE_ENTRIES = 2000;
const DEFAULT_TIMEOUT_MS = 4000;

const serverCache = new Map<string, string>();
const inFlight = new Map<string, Promise<string>>();

function setCache(key: string, value: string) {
  if (serverCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = serverCache.keys().next().value;
    if (firstKey !== undefined) serverCache.delete(firstKey);
  }
  serverCache.set(key, value);
}

async function fetchJsonWithTimeout(url: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<unknown> {
  const res = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(timeoutMs),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

async function translateViaCustomEndpoint(text: string): Promise<string | null> {
  const customUrl = process.env.TRANSLATE_API_URL?.trim();
  if (!customUrl) return null;

  try {
    const res = await fetch(customUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ q: text, source: "en", target: "hi", format: "text" }),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { translatedText?: unknown };
    return typeof data?.translatedText === "string" && data.translatedText.trim()
      ? data.translatedText.trim()
      : null;
  } catch {
    return null;
  }
}

async function translateViaGoogleGtx(text: string): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(text)}`;
    const data = await fetchJsonWithTimeout(url);
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
    const joined = data[0]
      .map((part) => (Array.isArray(part) && typeof part[0] === "string" ? part[0] : ""))
      .join("")
      .trim();
    return joined || null;
  } catch {
    return null;
  }
}

async function translateViaMyMemory(text: string): Promise<string | null> {
  // MyMemory GET endpoint caps around ~500 chars cleanly
  if (text.length > 480) return null;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hi`;
    const data = (await fetchJsonWithTimeout(url)) as {
      responseStatus?: number;
      responseData?: { translatedText?: unknown };
    };
    if (data?.responseStatus !== 200) return null;
    const translated = data?.responseData?.translatedText;
    if (typeof translated !== "string") return null;
    const cleaned = translated.trim();
    if (!cleaned || cleaned.toUpperCase().startsWith("MYMEMORY WARNING")) return null;
    return cleaned;
  } catch {
    return null;
  }
}

async function translateViaLingva(text: string): Promise<string | null> {
  try {
    const url = `https://lingva.ml/api/v1/en/hi/${encodeURIComponent(text)}`;
    const data = (await fetchJsonWithTimeout(url)) as { translation?: unknown };
    return typeof data?.translation === "string" && data.translation.trim()
      ? data.translation.trim()
      : null;
  } catch {
    return null;
  }
}

/**
 * Translates a single English string to Hindi using free, zero-package HTTP APIs
 * with multi-provider fallback and in-memory caching. Always resolves safely to
 * the original string if all providers fail.
 */
export async function translateToHindi(text: string): Promise<string> {
  if (!text || typeof text !== "string") return text;
  const trimmed = text.trim();
  if (!trimmed) return text;

  const staticHit = lookupStaticHindi(trimmed);
  if (staticHit) return staticHit;

  if (!needsHindiTranslation(trimmed)) return text;

  const cached = serverCache.get(trimmed);
  if (cached) return cached;

  const pending = inFlight.get(trimmed);
  if (pending) return pending;

  const promise = (async () => {
    const providers = [
      translateViaCustomEndpoint,
      translateViaGoogleGtx,
      translateViaMyMemory,
      translateViaLingva,
    ];

    for (const provider of providers) {
      const result = await provider(trimmed);
      if (result) {
        setCache(trimmed, result);
        return result;
      }
    }

    return text;
  })().finally(() => {
    inFlight.delete(trimmed);
  });

  inFlight.set(trimmed, promise);
  return promise;
}

/**
 * Batch-translates unique English strings to Hindi with bounded concurrency and
 * an optional time budget so server rendering never stalls if offline.
 */
export async function translateBatchToHindi(
  texts: readonly string[],
  options: { concurrency?: number; budgetMs?: number } = {}
): Promise<Record<string, string>> {
  const { concurrency = 5, budgetMs = 6000 } = options;
  const result: Record<string, string> = {};
  const toFetch: string[] = [];
  const seen = new Set<string>();

  for (const raw of texts) {
    if (typeof raw !== "string") continue;
    const trimmed = raw.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);

    const staticHit = lookupStaticHindi(trimmed);
    if (staticHit) {
      result[trimmed] = staticHit;
      continue;
    }

    if (!needsHindiTranslation(trimmed)) {
      result[trimmed] = raw;
      continue;
    }

    const cached = serverCache.get(trimmed);
    if (cached) {
      result[trimmed] = cached;
      continue;
    }

    toFetch.push(trimmed);
  }

  if (toFetch.length === 0) return result;

  const deadline = Date.now() + budgetMs;
  let cursor = 0;

  async function worker() {
    while (cursor < toFetch.length) {
      if (Date.now() > deadline) break;
      const item = toFetch[cursor++];
      if (!item) continue;
      result[item] = await translateToHindi(item);
    }
  }

  const workerCount = Math.min(concurrency, toFetch.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  for (const item of toFetch) {
    if (!(item in result)) {
      result[item] = item;
    }
  }

  return result;
}
