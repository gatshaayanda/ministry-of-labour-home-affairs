"use client";

import { useCallback, useEffect, useState } from "react";
import type { MinistryLanguage } from "@/lib/ministry-i18n";

export const MINISTRY_LANGUAGE_KEY = "ministry:language:v1";
export const MINISTRY_LANGUAGE_EVENT = "ministry-language-change";

export function useMinistryLanguage(): [MinistryLanguage, (language: MinistryLanguage) => void] {
  const [language, setLanguageState] = useState<MinistryLanguage>("en");
  useEffect(() => {
    const read = () => {
      try { setLanguageState(window.localStorage.getItem(MINISTRY_LANGUAGE_KEY) === "tn" ? "tn" : "en"); }
      catch { setLanguageState("en"); }
    };
    read();
    window.addEventListener(MINISTRY_LANGUAGE_EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(MINISTRY_LANGUAGE_EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  const setLanguage = useCallback((next: MinistryLanguage) => {
    setLanguageState(next);
    try { window.localStorage.setItem(MINISTRY_LANGUAGE_KEY, next); } catch {}
    window.dispatchEvent(new Event(MINISTRY_LANGUAGE_EVENT));
  }, []);
  return [language, setLanguage];
}
