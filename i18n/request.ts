import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import { translateBatchToHindi } from "@/lib/translate";

type MessageNode = string | MessageNode[] | { [key: string]: MessageNode };

function collectMissingStrings(
  enNode: MessageNode,
  hiNode: MessageNode | undefined,
  missing: string[]
) {
  if (typeof enNode === "string") {
    const hiMissing =
      typeof hiNode !== "string" || (enNode.trim() !== "" && hiNode.trim() === "");
    if (hiMissing && enNode.trim()) {
      missing.push(enNode);
    }
    return;
  }

  if (Array.isArray(enNode)) {
    const hiArr = Array.isArray(hiNode) ? hiNode : [];
    enNode.forEach((item, idx) => collectMissingStrings(item, hiArr[idx], missing));
    return;
  }

  if (enNode && typeof enNode === "object") {
    const hiObj =
      hiNode && typeof hiNode === "object" && !Array.isArray(hiNode) ? hiNode : {};
    for (const key of Object.keys(enNode)) {
      collectMissingStrings(enNode[key], hiObj[key], missing);
    }
  }
}

function mergeMissingStrings(
  enNode: MessageNode,
  hiNode: MessageNode | undefined,
  translations: Record<string, string>
): MessageNode {
  if (typeof enNode === "string") {
    if (typeof hiNode === "string" && (hiNode.trim() !== "" || enNode.trim() === "")) {
      return hiNode;
    }
    return translations[enNode.trim()] ?? enNode;
  }

  if (Array.isArray(enNode)) {
    if (Array.isArray(hiNode) && hiNode.length > 0) {
      return hiNode.map((item, idx) =>
        enNode[idx] !== undefined
          ? mergeMissingStrings(enNode[idx], item, translations)
          : item
      );
    }
    return enNode.map((item) => mergeMissingStrings(item, undefined, translations));
  }

  if (enNode && typeof enNode === "object") {
    const hiObj =
      hiNode && typeof hiNode === "object" && !Array.isArray(hiNode) ? hiNode : {};
    const merged: Record<string, MessageNode> = { ...hiObj };
    for (const key of Object.keys(enNode)) {
      merged[key] = mergeMissingStrings(enNode[key], hiObj[key], translations);
    }
    return merged;
  }

  return hiNode ?? enNode;
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as "en" | "hi")) {
    locale = routing.defaultLocale;
  }

  const localeMessages = (await import(`../public/collections/${locale}.json`)).default as Record<
    string,
    MessageNode
  >;

  if (locale === "hi") {
    const enMessages = (await import("../public/collections/en.json")).default as Record<
      string,
      MessageNode
    >;
    const missing: string[] = [];
    collectMissingStrings(enMessages, localeMessages, missing);

    if (missing.length > 0) {
      const translations = await translateBatchToHindi(missing, {
        concurrency: 4,
        budgetMs: 2500,
      });
      return {
        locale,
        messages: mergeMissingStrings(enMessages, localeMessages, translations) as Record<
          string,
          MessageNode
        >,
      };
    }
  }

  return {
    locale,
    messages: localeMessages,
  };
});
