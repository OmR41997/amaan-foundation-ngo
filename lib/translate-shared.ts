export const DEVANAGARI_REGEX = /[\u0900-\u097F]/;

/**
 * Instant offline dictionary for recurring NGO roles, gallery categories,
 * and common location labels so fixed domain terms translate immediately
 * without waiting on an external HTTP call.
 */
export const STATIC_HINDI_DICTIONARY: Record<string, string> = {
  "founder & president": "संस्थापक एवं अध्यक्ष",
  "vice president": "उपाध्यक्ष",
  treasurer: "कोषाध्यक्ष",
  secretary: "सचिव",
  "joint secretary": "संयुक्त सचिव",
  patron: "संरक्षक",
  "core member": "मुख्य सदस्य",
  "medical support": "चिकित्सा सहयोग",
  "medical team": "मेडिकल टीम",
  "legal advisor": "कानूनी सलाहकार",
  "media incharge": "मीडिया प्रभारी",
  "executive member": "कार्यकारिणी सदस्य",
  volunteer: "स्वयंसेवक",
  "all categories": "सभी श्रेणियां",
  "education support": "शिक्षा सहायता",
  educational: "शैक्षिक",
  education: "शिक्षा",
  healthcare: "स्वास्थ्य सेवा",
  "ration & relief": "राशन एवं राहत",
  distribution: "वितरण",
  "awareness & press": "जागरूकता एवं प्रेस",
  awareness: "जागरूकता",
  "community events": "सामुदायिक कार्यक्रम",
  event: "कार्यक्रम",
  "project gullak": "प्रोजेक्ट गुल्लक",
  gullak: "गुल्लक",
  general: "सामान्य",
  "gallery image": "गैलरी चित्र",
  india: "भारत",
  chhattisgarh: "छत्तीसगढ़",
  bilaspur: "बिलासपुर",
  "bilaspur, chhattisgarh, india": "बिलासपुर, छत्तीसगढ़, भारत",
  "amaan ansari welfare foundation": "अमान अंसारी वेलफेयर फाउंडेशन",
};

export function lookupStaticHindi(text: string): string | undefined {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return undefined;
  return STATIC_HINDI_DICTIONARY[normalized];
}

export function needsHindiTranslation(text: string): boolean {
  if (!text || typeof text !== "string") return false;
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (DEVANAGARI_REGEX.test(trimmed)) return false;
  if (/^(https?:\/\/|\/)/i.test(trimmed)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return false;
  if (!/[a-zA-Z]/.test(trimmed)) return false;
  if (lookupStaticHindi(trimmed)) return false;
  return true;
}

export function resolveTranslatedText(
  translations: Record<string, string>,
  original: string
): string {
  if (!original) return original;
  const trimmed = original.trim();
  if (!trimmed) return original;
  return (
    translations[original] ??
    translations[trimmed] ??
    lookupStaticHindi(trimmed) ??
    original
  );
}
