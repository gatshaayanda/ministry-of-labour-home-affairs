"use client";

import { useMinistryLanguage } from "@/lib/useMinistryLanguage";
import "@/app/ministry-language.css";

export default function MinistryLanguageToggle() {
  const [language, setLanguage] = useMinistryLanguage();
  return <div className="ministry-language-toggle" role="group" aria-label={language === "tn" ? "Tlhopha puo" : "Choose language"}>
    <button type="button" onClick={()=>setLanguage("en")} aria-label="English" aria-pressed={language === "en"} title="English">EN</button>
    <button type="button" onClick={()=>setLanguage("tn")} aria-label="Setswana" aria-pressed={language === "tn"} title="Setswana">TN</button>
  </div>;
}
