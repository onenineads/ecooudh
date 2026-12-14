import { createContext, useContext, useEffect, type ReactNode } from "react";
import { dictionaries, type Dict } from "./content";
import { useQuery } from "@tanstack/react-query";
import { homepageQueryOptions } from "@/lib/homepage-query";
import { applyCopy } from "@/lib/content-copy";

type Ctx = { locale: "en"; t: Dict; dir: "ltr" };

// Keep one context instance across hot reloads so provider and consumers never split.
const g = globalThis as { __ecoLocaleCtx?: React.Context<Ctx | null> };
const LocaleContext = (g.__ecoLocaleCtx ??= createContext<Ctx | null>(null));

export function LocaleProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    window.localStorage.removeItem("ecooudh-locale");
  }, []);

  return (
    <LocaleContext.Provider
      value={{ locale: "en", t: dictionaries.en, dir: "ltr" }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}

export function SiteCopyProvider({ children }: { children: ReactNode }) {
  const { data } = useQuery(homepageQueryOptions());
  return <LocaleContext.Provider value={{ locale: "en", dir: "ltr", t: applyCopy(data) }}>{children}</LocaleContext.Provider>;
}
