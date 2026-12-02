"use client";

import { useCallback } from "react";
import { t as translate, tl as localize, type StringKey } from "./i18n";
import { useStore } from "./store";
import type { L } from "./types";

export function useT() {
  const locale = useStore((s) => s.locale);
  const t = useCallback((k: StringKey) => translate(locale, k), [locale]);
  const tl = useCallback((v: L) => localize(locale, v), [locale]);
  return { t, tl, locale };
}
