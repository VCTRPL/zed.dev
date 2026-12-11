import { createContext, useContext, useEffect, useState } from "react";
import { strings } from "./strings";

// Countries that get the Portuguese site; everyone else gets English.
const PT_COUNTRIES = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);
const KEY = "zed-lang"; // set only when the visitor picks a language by hand

const LangContext = createContext({ lang: "pt", setLang: () => {} });

function fromBrowser() {
  const l = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
  return l.startsWith("pt") ? "pt" : "en";
}

function stored() {
  try {
    const v = localStorage.getItem(KEY);
    return v === "pt" || v === "en" ? v : null;
  } catch {
    return null;
  }
}

export function LangProvider({ children }) {
  // First guess from the browser so there is no flash, then the IP decides.
  const [lang, setLangState] = useState(() => stored() || fromBrowser());

  useEffect(() => {
    if (stored()) return;
    const ctrl = new AbortController();
    fetch("/api/geo", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.country) setLangState(PT_COUNTRIES.has(d.country.toUpperCase()) ? "pt" : "en");
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    const t = strings[lang].meta;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", t.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.ogDescription);
  }, [lang]);

  const setLang = (l) => {
    try {
      localStorage.setItem(KEY, l);
    } catch {}
    setLangState(l);
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useT = () => strings[useContext(LangContext).lang];
